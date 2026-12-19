#!/usr/bin/env python3
"""Zahlen deiner Kanal-Uploads: Aufrufe, Likes, Kommentare, Alter, Aufrufe pro Tag.

Benutzung:
  python3 studio/stats.py                  # Tabelle + Bericht studio/reports/stats-JJJJ-MM-TT.json
                                           # (Datum nach deutscher Zeit)
  python3 studio/stats.py --sort pro-tag   # nach Aufrufen pro Tag sortieren
  python3 studio/stats.py --dry-run        # nur zeigen, was abgefragt würde (kein Netzwerk)

Ablauf (nur Daten des eigenen Kanals, je 1 Quota-Einheit pro Aufruf):
  channels.list (mine=true) → Uploads-Playlist → playlistItems.list → videos.list (Statistiken)
Verknüpft mit studio/published.json: welches Video zu welcher Story gehört. Dem Besitzer übergebene
Geschichten ("uebergeben": true, ohne Video-ID – studio/uebergabe.py) haben noch keine Zahlen; sie werden
übersprungen und mit einem Hinweis genannt, bis python3 studio/upload.py --abgleich ihre Video-ID nachträgt.
"""
from __future__ import annotations

import argparse
import re
import sys
import unicodedata
from datetime import datetime, timezone

import yt_auth
from upload import PRIVACY_DE, PUBLISHED_PATH, STUDIO, load_published, rel, write_json_atomic
from yt_auth import ApiError, YtError

REPORTS_DIR = STUDIO / "reports"
LOCAL_TZ = "Europe/Berlin"
SORTS = ("neu", "aufrufe", "pro-tag")
COLUMNS = (("Titel", 42, "<"), ("Aufrufe", 9, ">"), ("Likes", 7, ">"), ("Kommentare", 10, ">"),
           ("Alter (Tage)", 12, ">"), ("Aufrufe/Tag", 11, ">"), ("Sichtbarkeit", 14, "<"))


# ---------------------------------------------------------------- Abfragen
def fetch_channel() -> dict:
    data = yt_auth.api_get("channels", {"part": "snippet,contentDetails,statistics", "mine": "true"},
                           "Kanal abfragen")
    items = data.get("items") or []
    if not items:
        raise ApiError("Für dieses Google-Konto gibt es keinen YouTube-Kanal (oder der Refresh-Token "
                       "gehört zu einem anderen Konto).")
    return items[0]


def fetch_upload_ids(playlist_id: str, limit: int) -> list[str]:
    ids, seen, page = [], set(), None
    while len(ids) < limit:
        params = {"part": "contentDetails", "playlistId": playlist_id, "maxResults": 50}
        if page:
            params["pageToken"] = page
        try:
            data = yt_auth.api_get("playlistItems", params, "Uploads auflisten")
        except ApiError as err:
            if err.status == 404 and not ids:  # neuer Kanal: Uploads-Playlist gibt es noch nicht
                return []
            raise
        for item in data.get("items") or []:
            vid = (item.get("contentDetails") or {}).get("videoId")
            if vid and vid not in seen:
                seen.add(vid)
                ids.append(vid)
        page = data.get("nextPageToken")
        if not page:
            break
    return ids[:limit]


def fetch_videos(ids: list[str]) -> dict:
    found = {}
    for start in range(0, len(ids), 50):
        batch = ids[start:start + 50]
        data = yt_auth.api_get("videos", {"part": "snippet,statistics,status,contentDetails", "id": ",".join(batch)},
                               "Statistiken abfragen")
        for item in data.get("items") or []:
            if item.get("id"):
                found[item["id"]] = item
    return found


# ---------------------------------------------------------------- Auswertung
def local_date(now: datetime) -> str:
    """Datum nach deutscher Zeit (wie DATUM im Tageslauf); ohne Zeitzonendaten in UTC."""
    try:
        from zoneinfo import ZoneInfo
        return now.astimezone(ZoneInfo(LOCAL_TZ)).strftime("%Y-%m-%d")
    except (ImportError, KeyError, OSError, ValueError):  # KeyError = ZoneInfoNotFoundError
        return now.astimezone(timezone.utc).strftime("%Y-%m-%d")


def to_int(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def parse_time(value):
    if not value:
        return None
    text = value[:-1] + "+00:00" if value.endswith("Z") else value
    try:
        when = datetime.fromisoformat(text)
    except ValueError:
        return None
    return when if when.tzinfo else when.replace(tzinfo=timezone.utc)


def iso_seconds(value):
    match = re.fullmatch(r"P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?", value or "")
    if not match:
        return None
    days, hours, minutes, seconds = (int(x or 0) for x in match.groups())
    return ((days * 24 + hours) * 60 + minutes) * 60 + seconds


def studio_entries(published: list) -> list[dict]:
    return [e for e in published if isinstance(e, dict) and e.get("video_id")]


def handed_over(published: list) -> list[dict]:
    """Übergebene Geschichten ohne Video-ID: veröffentlicht, aber (noch) keiner Zahl zuzuordnen."""
    return [e for e in published if isinstance(e, dict) and e.get("uebergeben") is True and not e.get("video_id")]


def handed_over_note(entries: list[dict]) -> str:
    names = ", ".join(f"„{e.get('title') or e.get('story') or '?'}“" for e in entries)
    return (f"Hinweis: {len(entries)} übergebene Geschichte(n) ohne Video-ID übersprungen ({names}) – du hast sie "
            "selbst hochgeladen; ihre Zahlen stehen oben ohne *, sobald python3 studio/upload.py --abgleich die "
            "Video-ID nachgetragen hat.")


def build_rows(order: list[str], videos: dict, published: list, now: datetime) -> list[dict]:
    by_id = {e["video_id"]: e for e in studio_entries(published)}
    rows = []
    for vid in order:
        item = videos.get(vid)
        if not item:
            continue
        snippet = item.get("snippet") or {}
        stats = item.get("statistics") or {}
        entry = by_id.get(vid)
        when = parse_time(snippet.get("publishedAt"))
        age = max((now - when).total_seconds() / 86400, 0.0) if when else None
        views = to_int(stats.get("viewCount"))
        rows.append({
            "video_id": vid,
            "title": snippet.get("title") or (entry or {}).get("title") or "",
            "published_at": snippet.get("publishedAt"),
            "privacy": (item.get("status") or {}).get("privacyStatus"),
            "duration_s": iso_seconds((item.get("contentDetails") or {}).get("duration")),
            "views": views,
            "likes": to_int(stats.get("likeCount")),
            "comments": to_int(stats.get("commentCount")),
            "age_days": round(age, 2) if age is not None else None,
            # Videos jünger als 1 Tag werden durch 1 geteilt, sonst wären die Werte übertrieben.
            "views_per_day": round(views / max(age, 1.0), 1) if views is not None and age is not None else None,
            "story": entry.get("story") if entry else None,
            "url": f"https://youtube.com/shorts/{vid}",
        })
    return rows


def sort_rows(rows: list[dict], how: str) -> None:
    if how == "neu":
        rows.sort(key=lambda r: r.get("published_at") or "", reverse=True)
    else:
        field = "views" if how == "aufrufe" else "views_per_day"
        rows.sort(key=lambda r: (r.get(field) is not None, r.get(field) or 0), reverse=True)


def sum_rows(rows: list[dict]) -> dict:
    def total(key):
        return sum(r.get(key) or 0 for r in rows)

    views = total("views")
    return {"videos": len(rows), "views": views, "likes": total("likes"), "comments": total("comments"),
            "avg_views": round(views / len(rows), 1) if rows else 0}


def channel_summary(channel: dict) -> dict:
    stats = channel.get("statistics") or {}
    playlists = (channel.get("contentDetails") or {}).get("relatedPlaylists") or {}
    return {
        "id": channel.get("id"),
        "title": (channel.get("snippet") or {}).get("title"),
        "subscribers": None if stats.get("hiddenSubscriberCount") else to_int(stats.get("subscriberCount")),
        "views": to_int(stats.get("viewCount")),
        "videos": to_int(stats.get("videoCount")),
        "uploads_playlist": playlists.get("uploads"),
    }


# ---------------------------------------------------------------- Ausgabe
def num(value) -> str:
    return "–" if value is None else f"{value:,}".replace(",", ".")


def dec(value) -> str:
    if value is None:
        return "–"
    return f"{value:,.1f}".replace(",", "§").replace(".", ",").replace("§", ".")


def width(text: str) -> int:
    """Breite im Terminal (Emoji/asiatische Zeichen = 2, Verbinder = 0)."""
    total = 0
    for ch in text:
        if unicodedata.combining(ch) or ch in "\u200d\ufe0e\ufe0f":
            continue
        total += 2 if unicodedata.east_asian_width(ch) in ("W", "F") else 1
    return total


def pad(text, size: int, align: str) -> str:
    text = " ".join(str(text).split())
    if width(text) > size:
        cut = ""
        for ch in text:
            if width(cut + ch) > size - 1:
                break
            cut += ch
        text = cut + "…"
    fill = " " * (size - width(text))
    return text + fill if align == "<" else fill + text


def print_table(rows: list[dict]) -> None:
    header = "  ".join(pad(name, size, align) for name, size, align in COLUMNS).rstrip()
    print(header)
    print("-" * width(header))
    for r in rows:
        title = ("* " if r.get("story") else "") + (r.get("title") or "")
        privacy = PRIVACY_DE.get(r.get("privacy"), r.get("privacy") or "–")
        cells = (title, num(r.get("views")), num(r.get("likes")), num(r.get("comments")),
                 dec(r.get("age_days")), dec(r.get("views_per_day")), privacy)
        print("  ".join(pad(c, size, align) for c, (_, size, align) in zip(cells, COLUMNS)).rstrip())


def print_summary(channel: dict, totals: dict, rows: list[dict], missing: list[dict],
                  handed: list[dict] | None = None) -> None:
    subs = "verborgen" if channel["subscribers"] is None else num(channel["subscribers"])
    print(f"\nKanal „{channel['title']}“: {subs} Abonnenten · {num(channel['views'])} Aufrufe insgesamt · "
          f"{num(channel['videos'])} Videos")
    print(f"Summe der {totals['videos']} Videos oben: {num(totals['views'])} Aufrufe · {num(totals['likes'])} Likes · "
          f"{num(totals['comments'])} Kommentare · Ø {dec(totals['avg_views'])} Aufrufe pro Video")
    if any(r.get("story") for r in rows):
        print(f"* = vom Studio hochgeladen (laut {rel(PUBLISHED_PATH)})")
    if rows and all(r.get("privacy") == "private" for r in rows):
        print("Hinweis: Alle Videos sind privat und bekommen deshalb keine Aufrufe. Zum Veröffentlichen: "
              "YouTube-Studio-App → Inhalte → Video → Sichtbarkeit → Öffentlich.")
    for e in missing:
        print(f"Nicht (mehr) auf dem Kanal gefunden – gelöscht?: „{e.get('title', '?')}“ ({e['video_id']})")
    if handed:
        print(handed_over_note(handed))


# ---------------------------------------------------------------- Ablauf
def dry_run(args, published: list) -> int:
    base = yt_auth.api_base()
    today = local_date(datetime.now(timezone.utc))
    print("Testlauf (--dry-run): keine Netzwerkanfragen, kein Bericht gespeichert.")
    print("Geplante API-Aufrufe (je 1 Quota-Einheit, Tageskontingent 10.000):")
    print(f"  1. {base}/channels?part=snippet,contentDetails,statistics&mine=true")
    print(f"  2. {base}/playlistItems?part=contentDetails&playlistId=<Uploads>&maxResults=50"
          f"  (je 50 Videos, höchstens {args.max})")
    print(f"  3. {base}/videos?part=snippet,statistics,status,contentDetails&id=<bis zu 50 IDs>  (je 50 Videos)")
    for name in yt_auth.ENV_VARS:
        print(f"  {name}: {'gesetzt' if name not in yt_auth.missing_env() else 'FEHLT'}")
    entries = studio_entries(published)
    print(f"\nBekannte Uploads laut {rel(PUBLISHED_PATH)}: {len(entries)}")
    if entries:
        print_table([{"title": e.get("title"), "story": e.get("story"), "privacy": e.get("privacy")}
                     for e in entries])
    if handed_over(published):
        print(handed_over_note(handed_over(published)))
    print(f"\nBericht würde gespeichert unter: {rel(REPORTS_DIR / f'stats-{today}.json')}")
    return 0


def run(args) -> int:
    published = load_published()
    if args.dry_run:
        return dry_run(args, published)

    yt_auth.get_access_token(require=[yt_auth.SCOPE_READONLY])
    channel = channel_summary(fetch_channel())
    ids = fetch_upload_ids(channel["uploads_playlist"], args.max) if channel["uploads_playlist"] else []
    known = set(ids)
    # Studio-Videos außerhalb der neuesten --max Uploads trotzdem abfragen (und gelöschte erkennen).
    extra = []
    for e in studio_entries(published):
        if e["video_id"] not in known:
            known.add(e["video_id"])
            extra.append(e["video_id"])
    order = ids + extra
    videos = fetch_videos(order)
    now = datetime.now(timezone.utc)
    rows = build_rows(order, videos, published, now)
    sort_rows(rows, args.sort)
    missing = list({e["video_id"]: e for e in studio_entries(published)
                    if e["video_id"] not in videos}.values())
    totals = sum_rows(rows)

    handed = handed_over(published)
    report = {
        "generated_at": now.replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "channel": {k: v for k, v in channel.items() if k != "uploads_playlist"},
        "totals": totals,
        "quota_units": yt_auth.api_calls,
        "videos": rows,
        "published_not_found": missing,
        "uebergeben_ohne_video_id": [{k: e.get(k) for k in ("story", "title", "uploaded_at")} for e in handed],
    }
    path = REPORTS_DIR / f"stats-{local_date(now)}.json"
    write_json_atomic(path, report)

    if rows:
        print_table(rows)
    else:
        print("Auf dem Kanal gibt es noch keine Videos.")
    print_summary(channel, totals, rows, missing, handed)
    print(f"\nBericht gespeichert: {rel(path)} · API-Kosten: {yt_auth.api_calls} Quota-Einheiten")
    return 0


def main(argv=None) -> int:
    yt_auth.german_argparse()
    ap = argparse.ArgumentParser(
        description="Zeigt Aufrufe, Likes, Kommentare und Aufrufe pro Tag deiner Kanal-Uploads "
                    "und speichert einen Bericht unter studio/reports/.",
        epilog="Benötigt YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN (Scope youtube.readonly),\n"
               "Einrichtung: studio/GOOGLE-VERBINDEN.md, Teile 3–5. Zugang prüfen: python3 studio/google_check.py\n"
               "Exit-Codes: 0 = ok, 1 = Netzwerk-/API-Fehler, 2 = Konfiguration, 3 = Anmeldung abgelehnt.",
        formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--sort", choices=SORTS, default="neu",
                    help="Reihenfolge: neu (Standard), aufrufe oder pro-tag")
    ap.add_argument("--max", type=int, default=200, metavar="N",
                    help="höchstens N neueste Uploads abfragen (Standard: 200)")
    ap.add_argument("--dry-run", action="store_true", help="nur den Plan zeigen – kein Netzwerk, keine Dateien")
    args = ap.parse_args(argv)
    if args.max < 1:
        ap.error("--max muss mindestens 1 sein")
    try:
        return run(args)
    except YtError as err:
        return yt_auth.fail(err)
    except KeyboardInterrupt:
        yt_auth.log("Abgebrochen.")
        return 130


if __name__ == "__main__":
    sys.exit(main())
