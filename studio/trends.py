#!/usr/bin/env python3
"""Trend-Analyse: Welche kurzen Videos wachsen gerade am schnellsten?

Liest studio/config.json und fragt über die YouTube Data API v3 ab:
  * pro Suchbegriff („queries“) die meistgesehenen kurzen Videos (< 4 Min.)
    der letzten „days“ Tage in „region“/„language“   – search.list, je 100 Einheiten
  * die YouTube-Trends (mostPopular) der Kategorie „category_id“ (20 = Gaming)
                                                      – videos.list, 1 Einheit
  * Details aller gefundenen Videos, je 50 auf einmal – videos.list, je 1 Einheit
  * die 5 relevantesten Kommentare der 10 schnellsten Videos
                                                      – commentThreads.list, je 1 Einheit

Gelesen werden NUR Metadaten (Titel, Beschreibung, Tags, Zahlen, Kommentartexte
ohne Namen). Fremde Videos werden nie heruntergeladen.

Ergebnis: studio/trends/JJJJ-MM-TT.json (Datum nach deutscher Zeit, wie im
Tageslauf) und eine Top-15-Tabelle.
Die Videos sind nach Aufrufen pro Stunde sortiert (Alter mindestens 1 Stunde
gerechnet). likes, comments und like_rate sind null, wenn der Kanal die Zahl
ausblendet bzw. die Kommentare abgeschaltet hat.

Benutzung:
  python3 studio/trends.py              echter Lauf (braucht GOOGLE_API_KEY)
  python3 studio/trends.py --dry-run    zeigt Anfragen und Kontingent, ohne Netzwerk
  python3 studio/trends.py --selftest   Offline-Selbsttest
  python3 studio/trends.py --out /tmp/trends.json --no-comments

Kontingent: 10.000 Einheiten pro Tag und Google-Cloud-Projekt. Ein Lauf mit
6 Suchbegriffen braucht höchstens etwa 614 Einheiten.
"""
from __future__ import annotations

import argparse
import html
import http.client
import json
import math
import os
import re
import ssl
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

STUDIO = Path(__file__).resolve().parent
CONFIG_PATH = STUDIO / "config.json"
TRENDS_DIR = STUDIO / "trends"

API_BASE = "https://www.googleapis.com/youtube/v3/"
API_HOST = "www.googleapis.com"
KEY_ENV = "GOOGLE_API_KEY"
COST = {"search": 100, "videos": 1, "commentThreads": 1}  # Einheiten pro Aufruf
NAMES = {"search": "search.list", "videos": "videos.list", "commentThreads": "commentThreads.list"}
DAILY_QUOTA = 10_000
VIDEO_PARTS = "snippet,statistics,contentDetails"
CHART_SIZE = 25
CHART_LABEL = "chart:mostPopular"  # steht in matched_queries bei Videos aus den Trends
BATCH = 50                # videos.list nimmt höchstens 50 IDs auf einmal
COMMENT_VIDEOS = 10       # Kommentare für die 10 schnellsten Videos …
COMMENTS_PER_VIDEO = 5    # … jeweils die 5 relevantesten
MIN_AGE_HOURS = 1.0       # ganz frische Videos nicht absurd hochrechnen
MAX_DAYS = 3650           # „days“ höchstens 10 Jahre (fängt auch Infinity/NaN ab)
SHORT_MAX_S = 180         # Shorts dürfen bis zu 3 Minuten lang sein
TABLE_ROWS = 15
RETRY_WAIT = (2, 6)       # Sekunden vor dem 2. und 3. Versuch
TIMEOUT = 30
LOCAL_TZ = "Europe/Berlin"  # Datum im Dateinamen (wie DATUM im Tageslauf, studio/DAILY.md)

_QUOTA = ("Das Tageskontingent der YouTube Data API (10.000 Einheiten) ist aufgebraucht. Es wird um "
          "Mitternacht Pazifikzeit zurückgesetzt (meist 9 Uhr deutscher Zeit).")
_KEY_INVALID = f"Der API-Schlüssel ist ungültig oder abgelaufen – {KEY_ENV} in den Umgebungseinstellungen prüfen."
_API_OFF = ("Die YouTube Data API v3 ist im Google-Cloud-Projekt dieses Schlüssels nicht aktiviert: "
            "console.cloud.google.com → APIs & Dienste → Bibliothek → „YouTube Data API v3“ → Aktivieren.")
_RESTRICTED = ("Der Schlüssel hat eine Anwendungseinschränkung (Websites, IP-Adressen oder Apps), die diese "
               "Anfrage blockiert. Beim Schlüssel „Anwendungseinschränkungen: Keine“ wählen und nur die "
               "API-Einschränkungen behalten.")
_SLOW_DOWN = "Zu viele Anfragen in kurzer Zeit – in ein paar Minuten erneut versuchen."
# Erklärungen zu Googles Fehlergründen („reason“)
HINTS = {
    "quotaExceeded": _QUOTA,
    "dailyLimitExceeded": _QUOTA,
    "rateLimitExceeded": _SLOW_DOWN,
    "userRateLimitExceeded": _SLOW_DOWN,
    "RATE_LIMIT_EXCEEDED": _SLOW_DOWN,
    "keyInvalid": _KEY_INVALID,
    "keyExpired": _KEY_INVALID,
    "API_KEY_INVALID": _KEY_INVALID,
    "API_KEY_EXPIRED": _KEY_INVALID,
    "accessNotConfigured": _API_OFF,
    "SERVICE_DISABLED": _API_OFF,
    "API_KEY_SERVICE_BLOCKED": ("Der Schlüssel darf die YouTube Data API v3 nicht benutzen: beim Schlüssel unter "
                                "„API-Einschränkungen“ die „YouTube Data API v3“ hinzufügen."),
    "API_KEY_HTTP_REFERRER_BLOCKED": _RESTRICTED,
    "API_KEY_IP_ADDRESS_BLOCKED": _RESTRICTED,
    "API_KEY_ANDROID_APP_BLOCKED": _RESTRICTED,
    "API_KEY_IOS_APP_BLOCKED": _RESTRICTED,
    "ipRefererBlocked": _RESTRICTED,
    "invalidRegionCode": "„region“ in studio/config.json ist kein gültiger Ländercode (z. B. „DE“).",
    "invalidRelevanceLanguage": "„language“ in studio/config.json ist kein gültiger Sprachcode (z. B. „de“).",
    "videoChartNotFound": "Für diese Kategorie/Region gibt es keine Trends-Liste („category_id“ prüfen).",
    "commentsDisabled": "Bei diesem Video sind die Kommentare abgeschaltet.",
    "videoNotFound": "Das Video gibt es nicht mehr oder es ist privat.",
    "backendError": "Vorübergehende Störung bei Google – später erneut versuchen.",
}
STATUS_HINTS = {
    401: f"Nicht angemeldet – {KEY_ENV} prüfen.",
    403: "Zugriff verweigert – Schlüssel-Einschränkungen und aktivierte APIs in der Google Cloud Console prüfen.",
    429: _SLOW_DOWN,
}
# Gründe, bei denen auch ein optionaler Schritt (Trends-Liste) den Lauf beendet
_FATAL = {"keyInvalid", "keyExpired", "accessNotConfigured", "SERVICE_DISABLED", "quotaExceeded",
          "dailyLimitExceeded", "ipRefererBlocked"}

_sleep = time.sleep  # im Selbsttest ersetzt


# ---------------------------------------------------------------- Hilfsfunktionen

def log(msg: str) -> None:
    print(msg, file=sys.stderr, flush=True)


def die(msg: str, code: int = 1) -> None:
    print(f"Fehler: {msg}", file=sys.stderr, flush=True)
    raise SystemExit(code)


def show(path: Path) -> str:
    """Pfad kurz anzeigen: relativ zum aktuellen Ordner, wenn möglich."""
    path = Path(path).resolve()
    try:
        return str(path.relative_to(Path.cwd()))
    except ValueError:
        return str(path)


def dedupe(values) -> list:
    seen, out = set(), []
    for value in values:
        if value and value not in seen:
            seen.add(value)
            out.append(value)
    return out


def clip(text, n: int) -> str:
    """Leerraum zusammenfassen und auf höchstens n Zeichen kürzen."""
    text = " ".join(str(text or "").split())
    return text if len(text) <= n else text[:n - 1].rstrip() + "…"


def to_int(value):
    try:
        return int(value)
    except (TypeError, ValueError):
        return None


def rfc3339(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def local_date(now: datetime) -> str:
    """Heutiges Datum nach deutscher Zeit (JJJJ-MM-TT); ohne Zeitzonendaten in UTC."""
    try:
        from zoneinfo import ZoneInfo
        return now.astimezone(ZoneInfo(LOCAL_TZ)).strftime("%Y-%m-%d")
    except (ImportError, KeyError, OSError, ValueError):  # KeyError = ZoneInfoNotFoundError
        return now.astimezone(timezone.utc).strftime("%Y-%m-%d")


def einheiten(n: int) -> str:
    return f"{de_int(n)} Einheit" + ("" if n == 1 else "en")


def de_int(n) -> str:
    return "–" if n is None else f"{int(round(n)):,}".replace(",", ".")


def de_pct(x) -> str:
    return "–" if x is None else f"{x * 100:.1f}".replace(".", ",") + " %"


def mmss(seconds) -> str:
    if seconds is None:
        return "–"
    h, rest = divmod(int(seconds), 3600)
    m, s = divmod(rest, 60)
    return f"{h}:{m:02d}:{s:02d}" if h else f"{m}:{s:02d}"


# ---------------------------------------------------------------- Kennzahlen

_DURATION = re.compile(r"P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+(?:[.,]\d+)?)S)?)?")


def parse_duration(value):
    """ISO-8601-Dauer wie „PT1M5S“ → Sekunden (int). None, wenn unlesbar."""
    if not isinstance(value, str):
        return None
    m = _DURATION.fullmatch(value.strip().upper())
    if not m or not any(m.groups()):
        return None
    weeks, days, hours, minutes, seconds = m.groups()
    total = ((int(weeks or 0) * 7 + int(days or 0)) * 86400 + int(hours or 0) * 3600
             + int(minutes or 0) * 60 + float((seconds or "0").replace(",", ".")))
    return int(math.floor(total + 0.5))


def age_hours(published, now: datetime):
    """Alter in Stunden seit publishedAt („2026-12-18T10:00:00Z“). None, wenn unlesbar."""
    if not isinstance(published, str) or not published.strip():
        return None
    try:
        dt = datetime.fromisoformat(published.strip().replace("Z", "+00:00"))
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return max(0.0, (now - dt).total_seconds() / 3600)


def views_per_hour(views, hours) -> float:
    """Aufrufe pro Stunde; das Alter zählt mindestens 1 Stunde."""
    if hours is None or not views:
        return 0.0
    return round(views / max(hours, MIN_AGE_HOURS), 1)


def like_rate(likes, views):
    """Likes pro Aufruf (0.05 = 5 %); None, wenn Likes ausgeblendet oder 0 Aufrufe."""
    if likes is None or not views:
        return None
    return round(likes / views, 4)


def metrics(item: dict, now: datetime, sources: list) -> dict:
    sn = item.get("snippet") or {}
    st = item.get("statistics") or {}
    cd = item.get("contentDetails") or {}
    views = to_int(st.get("viewCount")) or 0
    likes = to_int(st.get("likeCount"))
    comments = to_int(st.get("commentCount"))
    hours = age_hours(sn.get("publishedAt"), now)
    duration = parse_duration(cd.get("duration"))
    return {
        "id": item["id"],
        "url": f"https://youtu.be/{item['id']}",
        "title": sn.get("title") or "",
        "channel": sn.get("channelTitle") or "",
        "published_at": sn.get("publishedAt"),
        "age_hours": None if hours is None else round(hours, 1),
        "duration_s": duration,
        "is_short": duration is not None and 0 < duration <= SHORT_MAX_S,
        "views": views,
        "likes": likes,
        "comments": comments,
        "views_per_hour": views_per_hour(views, hours),
        "like_rate": like_rate(likes, views),
        "audio_language": sn.get("defaultAudioLanguage") or sn.get("defaultLanguage"),
        "tags": list(sn.get("tags") or []),
        "description_excerpt": clip(sn.get("description"), 200),
        "top_comments": [],
        "matched_queries": list(sources),
    }


# ---------------------------------------------------------------- Konfiguration

def load_config(path: Path) -> dict:
    path = Path(path)
    try:
        cfg = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        die(f"Konfiguration nicht gefunden: {show(path)}", 2)
    except json.JSONDecodeError as e:
        die(f"{show(path)} ist kein gültiges JSON (Zeile {e.lineno}, Spalte {e.colno}: {e.msg}).", 2)
    except (OSError, UnicodeDecodeError) as e:
        die(f"{show(path)} kann nicht gelesen werden: {e}", 2)
    if not isinstance(cfg, dict):
        die(f"{show(path)} muss ein JSON-Objekt {{…}} enthalten.", 2)

    problems = []
    region, language = cfg.get("region"), cfg.get("language")
    days, per_query, queries = cfg.get("days"), cfg.get("max_per_query"), cfg.get("queries")
    category = str(cfg.get("category_id", "20"))
    if not (isinstance(region, str) and re.fullmatch(r"[A-Za-z]{2}", region)):
        problems.append("„region“ muss ein Ländercode mit 2 Buchstaben sein, z. B. „DE“")
    if not (isinstance(language, str) and re.fullmatch(r"[A-Za-z]{2,3}(-[A-Za-z0-9]+)*", language)):
        problems.append("„language“ muss ein Sprachcode sein, z. B. „de“")
    if isinstance(days, bool) or not isinstance(days, (int, float)) or not 0 < days <= MAX_DAYS:
        problems.append(f"„days“ muss eine Zahl größer als 0 und höchstens {MAX_DAYS} sein, z. B. 7")
    if isinstance(per_query, bool) or not isinstance(per_query, int) or per_query < 1:
        problems.append("„max_per_query“ muss eine ganze Zahl ab 1 sein (höchstens 50 werden genutzt)")
    if not (isinstance(queries, list) and queries and all(isinstance(q, str) and q.strip() for q in queries)):
        problems.append("„queries“ muss eine Liste mit mindestens einem Suchbegriff sein")
    if not re.fullmatch(r"\d+", category):
        problems.append("„category_id“ muss eine Kategorie-Nummer sein, z. B. „20“ (Gaming)")
    if problems:
        die(f"Fehler in {show(path)}:\n  - " + "\n  - ".join(problems), 2)
    if per_query > 50:
        log(f"Hinweis: „max_per_query“ = {per_query} – die API liefert höchstens 50, es werden 50 verwendet.")
    return {**cfg, "region": region.upper(), "language": language, "days": days,
            "max_per_query": min(per_query, 50), "queries": dedupe(q.strip() for q in queries),
            "category_id": category}


# ---------------------------------------------------------------- Anfragen

def chart_params(cfg: dict) -> dict:
    return {"part": VIDEO_PARTS, "chart": "mostPopular", "regionCode": cfg["region"],
            "videoCategoryId": cfg["category_id"], "maxResults": CHART_SIZE}


def search_params(cfg: dict, query: str, published_after: str) -> dict:
    return {"part": "snippet", "type": "video", "videoDuration": "short", "order": "viewCount",
            "regionCode": cfg["region"], "relevanceLanguage": cfg["language"],
            "publishedAfter": published_after, "maxResults": cfg["max_per_query"], "q": query}


def details_params(ids: list) -> dict:
    return {"part": VIDEO_PARTS, "id": ",".join(ids)}


def comment_params(video_id: str) -> dict:
    return {"part": "snippet", "videoId": video_id, "order": "relevance",
            "maxResults": COMMENTS_PER_VIDEO, "textFormat": "plainText"}


def build_url(endpoint: str, params: dict) -> str:
    return API_BASE + endpoint + "?" + urllib.parse.urlencode(params, safe=",:")


def planned_calls(cfg: dict, with_comments: bool = True) -> dict:
    """Obergrenze der Aufrufe pro Endpunkt (für --dry-run)."""
    searches = len(cfg["queries"])
    return {"search": searches,
            "videos": 1 + math.ceil(searches * cfg["max_per_query"] / BATCH),
            "commentThreads": COMMENT_VIDEOS if with_comments else 0}


def quota_units(calls: dict) -> int:
    return sum(COST[endpoint] * n for endpoint, n in calls.items())


# ---------------------------------------------------------------- HTTP

class TrendError(Exception):
    """Fehler mit fertiger deutscher Meldung."""


class NetError(TrendError):
    pass


class ApiError(TrendError):
    def __init__(self, status: int, reasons: list, message: str, endpoint: str):
        self.status, self.reasons, self.message, self.endpoint = status, reasons, message, endpoint
        super().__init__(self.german())

    @classmethod
    def from_http(cls, status: int, body: bytes, endpoint: str) -> ApiError:
        """Googles Fehler-JSON lesen: Gründe aus error.errors[] und error.details[]."""
        text = body.decode("utf-8", "replace")
        reasons, message = [], ""
        try:
            err = json.loads(text).get("error")
        except (ValueError, AttributeError):
            err, message = None, text
        if isinstance(err, dict):
            message = str(err.get("message") or "")
            entries = [e for key in ("errors", "details") if isinstance(err.get(key), list) for e in err[key]]
            reasons = dedupe(e.get("reason") for e in entries if isinstance(e, dict))
            if not reasons and err.get("status"):
                reasons = [str(err["status"])]
        elif isinstance(err, str):
            reasons = [err]
        return cls(status, reasons, clip(re.sub(r"<[^>]+>", "", message), 300), endpoint)

    def has_reason(self, *names: str) -> bool:
        return any(r in names for r in self.reasons)

    @property
    def fatal(self) -> bool:
        """Schlüssel-, Freischalt- oder Kontingentproblem: weitere Anfragen sind sinnlos."""
        return (self.status in (401, 403, 429) or self.status >= 500
                or any(r in _FATAL or r.startswith("API_KEY") for r in self.reasons))

    def short(self) -> str:
        text = f"{self.status} {'/'.join(self.reasons) or 'ohne Grund'}"
        return f"{text}: {self.message}" if self.message else text

    def german(self) -> str:
        name = NAMES.get(self.endpoint, self.endpoint)
        why = ", ".join(self.reasons) or "keiner angegeben"
        lines = [f"Google meldet Fehler {self.status} bei {name} (Grund: {why})."]
        if self.message:
            lines.append(f"  Meldung von Google: {self.message}")
        hint = next((HINTS[r] for r in self.reasons if r in HINTS), None) or STATUS_HINTS.get(self.status)
        if hint is None and self.status >= 500:
            hint = HINTS["backendError"]
        if hint:
            lines.append(f"  → {hint}")
        return "\n".join(lines)


def _wait(attempt: int, why: str) -> None:
    pause = RETRY_WAIT[attempt]
    log(f"{why} – neuer Versuch in {pause} s …")
    _sleep(pause)


def _error_body(e: urllib.error.HTTPError) -> bytes:
    try:
        return e.read() or b""
    except Exception:  # noqa: BLE001 – Fehlertext ist nur Zusatzinfo
        return b""
    finally:
        e.close()


def http_json(url: str, key: str, endpoint: str, urlopen) -> dict:
    """GET mit Schlüssel im Header x-goog-api-key; wiederholt bei 429/5xx und Netzproblemen."""
    req = urllib.request.Request(url, headers={"x-goog-api-key": key, "Accept": "application/json",
                                               "User-Agent": "studio-trends/1.0"})
    name = NAMES.get(endpoint, endpoint)
    for attempt in range(len(RETRY_WAIT) + 1):
        can_retry = attempt < len(RETRY_WAIT)
        try:
            with urlopen(req, timeout=TIMEOUT) as resp:
                raw = resp.read()
            return json.loads(raw.decode("utf-8"))
        except urllib.error.HTTPError as e:
            err = ApiError.from_http(e.code, _error_body(e), endpoint)
            if can_retry and (e.code == 429 or e.code >= 500
                              or err.has_reason("rateLimitExceeded", "userRateLimitExceeded", "backendError")):
                _wait(attempt, f"{name}: Google antwortet mit {e.code}")
                continue
            raise err from None
        except urllib.error.URLError as e:
            if isinstance(e.reason, ssl.SSLError):
                raise NetError(f"TLS-Fehler bei {API_HOST}: {e.reason}. Ist SSL_CERT_FILE auf das "
                               "CA-Bundle der Umgebung gesetzt?") from None
            text = str(e.reason)
            if "Tunnel connection failed" in text:
                status = text.split(":", 1)[-1].strip()
                if can_retry and status[:3] in ("429", "503"):
                    _wait(attempt, f"Netzwerk-Proxy ausgelastet ({status})")
                    continue
                raise NetError(f"Der Netzwerk-Proxy hat die Verbindung zu {API_HOST} abgelehnt ({status}). "
                               f"Ist {API_HOST} in den Netzwerkeinstellungen der Umgebung erlaubt?") from None
            if can_retry:
                _wait(attempt, f"Keine Verbindung zu {API_HOST} ({text})")
                continue
            raise NetError(f"Keine Verbindung zu {API_HOST} ({text}). "
                           "Internet- bzw. Proxy-Verbindung prüfen.") from None
        except (OSError, http.client.HTTPException) as e:
            if can_retry:
                _wait(attempt, f"Verbindung zu {API_HOST} abgebrochen ({type(e).__name__})")
                continue
            raise NetError(f"Verbindung zu {API_HOST} abgebrochen oder Zeitüberschreitung "
                           f"({type(e).__name__}: {e}).") from None
        except ValueError:
            raise NetError(f"Unerwartete Antwort von {name} (kein gültiges JSON).") from None
    raise AssertionError("unerreichbar")


class YouTube:
    """Kleiner Lese-Client für die YouTube Data API v3 (API-Schlüssel, kein OAuth)."""

    def __init__(self, key: str, urlopen=None):
        self._key = key
        self._urlopen = urlopen or urllib.request.urlopen
        self.calls = {endpoint: 0 for endpoint in COST}

    def get(self, endpoint: str, params: dict) -> dict:
        self.calls[endpoint] += 1  # auch fehlgeschlagene Aufrufe kosten Kontingent
        data = http_json(build_url(endpoint, params), self._key, endpoint, self._urlopen)
        return data if isinstance(data, dict) else {}

    @property
    def units(self) -> int:
        return quota_units(self.calls)


# ---------------------------------------------------------------- Ablauf

def parse_comments(data: dict) -> list:
    out = []
    for thread in data.get("items") or []:
        top = ((thread or {}).get("snippet") or {}).get("topLevelComment") or {}
        s = top.get("snippet") or {}
        text = clip(html.unescape(s.get("textDisplay") or s.get("textOriginal") or ""), 300)
        if text:
            out.append({"text": text, "likes": to_int(s.get("likeCount")) or 0})
    return out[:COMMENTS_PER_VIDEO]


def add_comments(yt: YouTube, videos: list) -> None:
    """Top-Kommentare nachladen. Fehler hier beenden den Lauf nie."""
    loaded = 0
    for v in videos:
        if not v["comments"]:  # 0 Kommentare oder abgeschaltet → Kontingent sparen
            continue
        try:
            data = yt.get("commentThreads", comment_params(v["id"]))
        except ApiError as e:
            if e.has_reason("quotaExceeded", "dailyLimitExceeded"):
                log("Hinweis: Kontingent aufgebraucht – keine weiteren Kommentare.")
                break
            if not e.has_reason("commentsDisabled"):
                log(f"Hinweis: Kommentare zu {v['id']} übersprungen ({e.short()})")
            continue
        except NetError as e:
            log(f"Hinweis: Kommentare nicht vollständig geladen – {e}")
            break
        v["top_comments"] = parse_comments(data)
        loaded += 1
    log(f"Top-Kommentare: {loaded} Videos")


def collect(yt: YouTube, cfg: dict, now: datetime, with_comments: bool = True) -> dict:
    after = rfc3339(now - timedelta(days=cfg["days"]))
    items: dict = {}    # id → Objekt aus videos.list
    sources: dict = {}  # id → Fundstellen (Trends / Suchbegriffe)

    def found(vid: str, label: str) -> None:
        labels = sources.setdefault(vid, [])
        if label not in labels:
            labels.append(label)

    # 1) Trends zuerst: kostet nur 1 Einheit und prüft gleich den Schlüssel.
    chart = {"region": cfg["region"], "category_id": cfg["category_id"], "ids": []}
    try:
        for item in yt.get("videos", chart_params(cfg)).get("items") or []:
            if isinstance(item.get("id"), str):
                items[item["id"]] = item
                chart["ids"].append(item["id"])
                found(item["id"], CHART_LABEL)
        log(f"Trends (Kategorie {cfg['category_id']}, {cfg['region']}): {len(chart['ids'])} Videos")
    except ApiError as e:
        if e.fatal:
            raise
        chart["error"] = e.short()
        log(f"Hinweis: Trends-Liste nicht verfügbar ({e.short()}) – weiter nur mit der Suche.")

    # 2) Suche pro Suchbegriff (je 100 Einheiten)
    queries = {}
    for q in cfg["queries"]:
        data = yt.get("search", search_params(cfg, q, after))
        ids = dedupe((it.get("id") or {}).get("videoId") for it in data.get("items") or [] if isinstance(it, dict))
        queries[q] = ids
        for vid in ids:
            found(vid, q)
        log(f"Suche „{q}“: {len(ids)} Videos")

    # 3) Details, je 50 IDs (je 1 Einheit)
    missing = [vid for vid in sources if vid not in items]
    for i in range(0, len(missing), BATCH):
        for item in yt.get("videos", details_params(missing[i:i + BATCH])).get("items") or []:
            if isinstance(item.get("id"), str):
                items[item["id"]] = item

    videos = [metrics(items[vid], now, sources[vid]) for vid in sources if vid in items]
    videos.sort(key=lambda v: (-v["views_per_hour"], -v["views"]))

    # 4) Top-Kommentare der schnellsten Videos (je 1 Einheit)
    if with_comments:
        add_comments(yt, videos[:COMMENT_VIDEOS])

    have = {v["id"] for v in videos}
    return {
        "generated_at": rfc3339(now),
        "date": local_date(now),
        "quota_estimate": yt.units,
        "quota_breakdown": {NAMES[e]: COST[e] * n for e, n in yt.calls.items() if n},
        "settings": {"region": cfg["region"], "language": cfg["language"], "days": cfg["days"],
                     "published_after": after, "max_per_query": cfg["max_per_query"],
                     "category_id": cfg["category_id"]},
        "queries": {q: [vid for vid in ids if vid in have] for q, ids in queries.items()},
        "chart": {**chart, "ids": [vid for vid in chart["ids"] if vid in have]},
        "videos": videos,
    }


def table(report: dict, rows: int = TABLE_ROWS) -> str:
    s, videos = report["settings"], report["videos"]
    day = (report.get("date") or report["generated_at"][:10]).split("-")
    shorts = sum(1 for v in videos if v["is_short"])
    lines = [
        f"Trend-Analyse vom {day[2]}.{day[1]}.{day[0]} – Region {s['region']}, Sprache {s['language']}, "
        f"Videos der letzten {s['days']:g} Tage",
        f"{len(videos)} Videos ausgewertet, davon {shorts} Shorts (bis 3 Min.) · Kontingent: "
        f"ca. {de_int(report['quota_estimate'])} von {de_int(DAILY_QUOTA)} Einheiten",
        "",
    ]
    if not videos:
        lines.append("Keine Videos gefunden – Suchbegriffe oder Zeitraum in studio/config.json anpassen.")
        return "\n".join(lines)
    head = f"{'#':>3}  {'Aufr./Std.':>10}  {'Aufrufe':>11}  {'Like-Rate':>9}  {'Dauer':>7}  "
    lines += [f"Top {min(rows, len(videos))} nach Aufrufen pro Stunde:",
              head + "Titel · Kanal", "-" * (len(head) + 60)]
    for i, v in enumerate(videos[:rows], 1):
        lines.append(f"{i:>3}  {de_int(v['views_per_hour']):>10}  {de_int(v['views']):>11}  "
                     f"{de_pct(v['like_rate']):>9}  {mmss(v['duration_s']):>7}  "
                     f"{clip(v['title'] + ' · ' + v['channel'], 60)}")
    return "\n".join(lines)


def dry_run_text(cfg: dict, now: datetime, out: Path, config_path: Path, with_comments: bool) -> str:
    after = rfc3339(now - timedelta(days=cfg["days"]))
    calls = planned_calls(cfg, with_comments)
    total = quota_units(calls)
    has_key = bool(os.environ.get(KEY_ENV, "").strip())
    steps = [(f"videos.list – Trends (mostPopular, Kategorie {cfg['category_id']}, {cfg['region']})",
              "1 Einheit", build_url("videos", chart_params(cfg)))]
    steps += [(f"search.list – „{q}“", "100 Einheiten", build_url("search", search_params(cfg, q, after)))
              for q in cfg["queries"]]
    steps.append((f"videos.list – Details aller gefundenen Videos, je {BATCH} IDs",
                   f"bis zu {calls['videos'] - 1} × 1 Einheit",
                   f"{API_BASE}videos?part={VIDEO_PARTS}&id=<bis zu {BATCH} IDs>"))
    if with_comments:
        steps.append((f"commentThreads.list – Top-{COMMENTS_PER_VIDEO}-Kommentare der {COMMENT_VIDEOS} "
                       "schnellsten Videos", f"bis zu {COMMENT_VIDEOS} × 1 Einheit",
                       f"{API_BASE}commentThreads?part=snippet&videoId=<ID>&order=relevance"
                       f"&maxResults={COMMENTS_PER_VIDEO}&textFormat=plainText"))
    lines = [
        "Probelauf – es wird nichts abgerufen und kein Kontingent verbraucht.",
        f"Konfiguration: {show(config_path)} – Region {cfg['region']}, Sprache {cfg['language']}, "
        f"Videos der letzten {cfg['days']:g} Tage, bis zu {cfg['max_per_query']} Treffer pro Suche",
        f"API-Schlüssel: {KEY_ENV} ist " + ("gesetzt" if has_key else "NICHT gesetzt (für den echten Lauf nötig)")
        + "; er wird im Header x-goog-api-key gesendet und nie angezeigt.",
        "",
        "Geplante Anfragen:",
    ]
    for i, (what, cost, url) in enumerate(steps, 1):
        lines += [f"{i:>3}. {what}  [{cost}]", f"     GET {url}"]
    lines += [
        "",
        f"Kontingent (Schätzung, Obergrenze): {de_int(total)} von {de_int(DAILY_QUOTA)} Einheiten pro Tag "
        f"→ reicht für etwa {DAILY_QUOTA // total} Läufe täglich.",
        "  " + " · ".join(f"{NAMES[e]}: {de_int(COST[e] * n)}" for e, n in calls.items() if n),
        f"Ergebnis käme nach: {show(out)}",
    ]
    return "\n".join(lines)


def write_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(f".{path.name}.tmp")
    try:
        tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        os.replace(tmp, path)
    except BaseException:
        try:
            tmp.unlink()  # keine halbe Datei liegen lassen (Schritt 8 im Tageslauf committet studio/trends/)
        except OSError:
            pass
        raise


def run(args: argparse.Namespace, urlopen=None, now: datetime | None = None) -> int:
    cfg = load_config(args.config)
    now = now or datetime.now(timezone.utc).replace(microsecond=0)
    out = args.out or TRENDS_DIR / f"{local_date(now)}.json"
    with_comments = not args.no_comments
    if args.dry_run:
        print(dry_run_text(cfg, now, out, args.config, with_comments))
        return 0
    key = os.environ.get(KEY_ENV, "").strip()
    if not key:
        die(f"Die Umgebungsvariable {KEY_ENV} fehlt. Trage deinen Google-API-Schlüssel (freigeschaltet für "
            "„YouTube Data API v3“) in den Einstellungen der Cloud-Umgebung ein und starte die Sitzung neu.", 2)
    yt = YouTube(key, urlopen)
    log(f"Frage YouTube ab (nur Metadaten), {len(cfg['queries'])} Suchbegriffe …")
    try:
        report = collect(yt, cfg, now, with_comments)
    except TrendError as e:
        die(f"{e}\n  (Bis zum Abbruch verbraucht: ca. {einheiten(yt.units)}.)", 1)
    try:
        write_json(Path(out), report)
    except OSError as e:
        die(f"{show(out)} kann nicht geschrieben werden: {e.strerror or e}", 1)
    print(table(report))
    print(f"\nGespeichert: {show(out)}  (Tags, Beschreibungen und Top-Kommentare stehen in der Datei)")
    return 0


# ---------------------------------------------------------------- Kommandozeile

class _Formatter(argparse.RawDescriptionHelpFormatter):
    def add_usage(self, usage, actions, groups, prefix=None):
        super().add_usage(usage, actions, groups, "Aufruf: " if prefix is None else prefix)


class _Parser(argparse.ArgumentParser):
    def error(self, message):
        for en, de in (("unrecognized arguments", "unbekannte Argumente"),
                       ("expected one argument", "erwartet einen Wert"), ("argument ", "Argument ")):
            message = message.replace(en, de)
        self.print_usage(sys.stderr)
        self.exit(2, f"Fehler: {message}\n")


def parse_args(argv=None) -> argparse.Namespace:
    ap = _Parser(
        prog="python3 studio/trends.py", formatter_class=_Formatter, add_help=False,
        description="Findet die kurzen Videos, die gerade am schnellsten wachsen (nur Metadaten über die\n"
                    "YouTube Data API v3 – es werden keine fremden Videos heruntergeladen).",
        epilog=f"Braucht die Umgebungsvariable {KEY_ENV} (nicht bei --dry-run und --selftest).\n"
               "Kontingent: 100 Einheiten pro Suchbegriff + etwa 14; Tageslimit 10.000 Einheiten.")
    g = ap.add_argument_group("Optionen")
    g.add_argument("-h", "--help", action="help", help="diese Hilfe anzeigen und beenden")
    g.add_argument("--config", type=Path, default=CONFIG_PATH, metavar="DATEI",
                   help="Konfiguration (Standard: studio/config.json)")
    g.add_argument("--out", type=Path, metavar="DATEI",
                   help="Ergebnis-Datei (Standard: studio/trends/JJJJ-MM-TT.json, Datum nach deutscher Zeit)")
    g.add_argument("--dry-run", action="store_true",
                   help="nur geplante Anfragen und Kontingent-Schätzung zeigen, ohne Netzwerk")
    g.add_argument("--no-comments", action="store_true",
                   help="keine Top-Kommentare laden (spart bis zu 10 Einheiten)")
    g.add_argument("--selftest", action="store_true", help="Offline-Selbsttest ausführen")
    return ap.parse_args(argv)


def main(argv=None) -> int:
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            try:
                stream.reconfigure(errors="replace")  # Emojis in Titeln dürfen nie abstürzen lassen
            except (ValueError, OSError):
                pass
    args = parse_args(argv)
    if args.selftest:
        return selftest()
    try:
        return run(args)
    except KeyboardInterrupt:
        log("\nAbgebrochen.")
        return 130


# ---------------------------------------------------------------- Selbsttest

def selftest() -> int:
    """Offline-Tests: Dauer, Kennzahlen, Fehlertexte und ein kompletter Lauf gegen eine Schein-API."""
    import contextlib
    import email.message
    import io
    import tempfile
    import unittest
    from unittest import mock

    now = datetime(2026, 12, 18, 12, 0, tzinfo=timezone.utc)
    module = sys.modules[__name__]

    def video(vid, hours, views, likes, comments, duration, title):
        stats = {"viewCount": str(views)}
        if likes is not None:
            stats["likeCount"] = str(likes)
        if comments is not None:
            stats["commentCount"] = str(comments)
        return {"id": vid, "statistics": stats, "contentDetails": {"duration": duration},
                "snippet": {"title": title, "channelTitle": f"Kanal {vid[:3]}", "tags": ["roblox"],
                            "publishedAt": rfc3339(now - timedelta(hours=hours)),
                            "description": "Teil 1 von 3.\n\n" * 40, "defaultAudioLanguage": "de"}}

    videos = {
        "AAAAAAAAAAA": video("AAAAAAAAAAA", 2, 10_000, 500, 40, "PT45S", "Roblox Story: Zahl über dem Kopf"),
        "BBBBBBBBBBB": video("BBBBBBBBBBB", 100, 50_000, None, None, "PT1M30S", "5 Psychologie-Fakten"),
        "CCCCCCCCCCC": video("CCCCCCCCCCC", 10, 200_000, 8_000, 900, "PT12M3S", "Gaming-Trend des Tages"),
    }
    search = {"roblox story deutsch": ["AAAAAAAAAAA", "CCCCCCCCCCC", "AAAAAAAAAAA"],
              "psychologie fakten": ["BBBBBBBBBBB", "GELOESCHT01"]}
    cfg = {"region": "DE", "language": "de", "days": 7, "max_per_query": 25,
           "queries": list(search), "category_id": "20"}

    class FakeGoogle:
        """Ersetzt urlopen und antwortet wie die YouTube-API – ganz ohne Netzwerk."""

        def __init__(self, errors=None, search_map=None):
            self.requests, self.errors, self.search = [], errors or {}, search_map or search

        def __call__(self, req, timeout=None):
            parts = urllib.parse.urlsplit(req.full_url)
            endpoint, p = parts.path.rsplit("/", 1)[-1], dict(urllib.parse.parse_qsl(parts.query))
            self.requests.append((endpoint, p, req.get_header("X-goog-api-key")))
            tag = p.get("q") or p.get("videoId") or p.get("chart") or "ids"
            queue = self.errors.get((endpoint, tag)) or self.errors.get((endpoint, "*"))
            if queue:
                status, reason = queue.pop(0)
                body = json.dumps({"error": {"code": status, "message": f"Test {reason} <b>fett</b>",
                                             "errors": [{"reason": reason, "domain": "youtube"}]}}).encode()
                raise urllib.error.HTTPError(req.full_url, status, "Fehler", email.message.Message(), io.BytesIO(body))
            if endpoint == "videos" and p.get("chart") == "mostPopular":
                items = [videos["CCCCCCCCCCC"]]
            elif endpoint == "videos":
                items = [videos[i] for i in p["id"].split(",") if i in videos]
            elif endpoint == "search":
                items = [{"id": {"kind": "youtube#video", "videoId": i}} for i in self.search.get(p["q"], [])]
            elif endpoint == "commentThreads":
                items = [{"snippet": {"topLevelComment": {"snippet": {
                    "textDisplay": "Teil 2 bitte! &#39;Krass&#39;", "likeCount": 12}}}}]
            else:
                raise AssertionError(endpoint)
            return io.BytesIO(json.dumps({"items": items}).encode())

    @contextlib.contextmanager
    def quiet():
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err), \
                mock.patch.object(module, "_sleep", lambda s: None):
            yield out, err

    def write_config(folder, data):
        path = Path(folder) / "config.json"
        path.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        return path

    class Tests(unittest.TestCase):
        def test_dauer(self):
            """ISO-8601-Dauer → Sekunden"""
            for raw, want in [("PT59S", 59), ("PT1M5S", 65), ("PT1H2M3S", 3723), ("PT15M", 900), ("P0D", 0),
                              ("P1DT2S", 86402), ("pt30s", 30), ("PT59.6S", 60), ("PT", None), ("P", None),
                              ("", None), ("1:05", None), (None, None)]:
                self.assertEqual(parse_duration(raw), want, raw)

        def test_aufrufe_pro_stunde(self):
            """Aufrufe pro Stunde, Alter mindestens 1 Stunde"""
            self.assertEqual(age_hours("2026-12-18T10:00:00Z", now), 2.0)
            self.assertIsNone(age_hours("gestern", now))
            self.assertEqual(views_per_hour(1000, 2.0), 500.0)
            self.assertEqual(views_per_hour(1000, 0.2), 1000.0)
            self.assertEqual(views_per_hour(1000, None), 0.0)
            self.assertEqual(views_per_hour(0, 5), 0.0)

        def test_like_rate(self):
            """Like-Rate; null bei ausgeblendeten Likes oder 0 Aufrufen"""
            self.assertEqual(like_rate(50, 1000), 0.05)
            self.assertIsNone(like_rate(None, 1000))
            self.assertIsNone(like_rate(5, 0))

        def test_formatierung(self):
            """Deutsche Zahlen, Dauer und Kürzen"""
            self.assertEqual(de_int(1234567), "1.234.567")
            self.assertEqual(de_pct(0.0421), "4,2 %")
            self.assertEqual((mmss(65), mmss(3723), mmss(None)), ("1:05", "1:02:03", "–"))
            self.assertEqual(clip("a  b\nc", 10), "a b c")
            self.assertEqual(len(clip("x" * 300, 200)), 200)
            self.assertEqual((einheiten(1), einheiten(614)), ("1 Einheit", "614 Einheiten"))

        def test_datum_deutsche_zeit(self):
            """Dateiname nach deutscher Zeit: 23:30 UTC im Dezember ist schon der nächste Tag"""
            self.assertEqual(local_date(now), "2026-12-18")
            try:
                from zoneinfo import ZoneInfo
                ZoneInfo(LOCAL_TZ)
            except (ImportError, KeyError, OSError, ValueError):
                self.skipTest("keine Zeitzonendaten – Datum wird in UTC gebildet")
            self.assertEqual(local_date(datetime(2026, 12, 18, 23, 30, tzinfo=timezone.utc)), "2026-12-19")
            self.assertEqual(local_date(datetime(2026, 7, 1, 21, 59, tzinfo=timezone.utc)), "2026-07-01")
            self.assertEqual(local_date(datetime(2026, 7, 1, 22, 0, tzinfo=timezone.utc)), "2026-07-02")

        def test_kompletter_lauf(self):
            """Kompletter Ablauf gegen die Schein-API: Sortierung, Fundstellen, Kommentare, Kontingent"""
            fake = FakeGoogle(errors={("commentThreads", "AAAAAAAAAAA"): [(403, "commentsDisabled")]})
            with quiet():
                report = collect(YouTube("test-schluessel", fake), cfg, now)
            ids = [v["id"] for v in report["videos"]]
            self.assertEqual(ids, ["CCCCCCCCCCC", "AAAAAAAAAAA", "BBBBBBBBBBB"])
            c, a, b = report["videos"]
            self.assertEqual((c["views_per_hour"], a["views_per_hour"], b["views_per_hour"]), (20000.0, 5000.0, 500.0))
            self.assertEqual(c["matched_queries"], [CHART_LABEL, "roblox story deutsch"])
            self.assertEqual(report["queries"], {"roblox story deutsch": ["AAAAAAAAAAA", "CCCCCCCCCCC"],
                                                 "psychologie fakten": ["BBBBBBBBBBB"]})
            self.assertEqual(report["chart"]["ids"], ["CCCCCCCCCCC"])
            self.assertEqual(c["top_comments"], [{"text": "Teil 2 bitte! 'Krass'", "likes": 12}])
            self.assertEqual((a["top_comments"], b["top_comments"]), ([], []))
            self.assertEqual((b["likes"], b["comments"], b["like_rate"]), (None, None, None))
            self.assertEqual((a["duration_s"], a["is_short"], c["is_short"]), (45, True, False))
            self.assertLessEqual(len(a["description_excerpt"]), 200)
            # 1 Trends + 2 Suchen + 1 Details + 2 Kommentare (B hat keine Kommentarzahl → kein Aufruf)
            self.assertEqual(report["quota_estimate"], 1 + 200 + 1 + 2)
            self.assertTrue(all(key == "test-schluessel" for _, _, key in fake.requests))
            p = next(p for e, p, _ in fake.requests if e == "search")
            self.assertEqual((p["publishedAfter"], p["maxResults"], p["videoDuration"], p["order"]),
                             ("2026-12-11T12:00:00Z", "25", "short", "viewCount"))
            self.assertTrue(set(report) >= {"generated_at", "quota_estimate", "queries", "videos"})

        def test_details_in_50er_paketen(self):
            """videos.list fragt höchstens 50 IDs auf einmal ab"""
            many = {"viele": [f"ID{i:09d}" for i in range(120)]}
            fake = FakeGoogle(search_map=many)
            with quiet():
                collect(YouTube("k", fake), {**cfg, "queries": ["viele"], "max_per_query": 50}, now, False)
            sizes = [len(p["id"].split(",")) for e, p, _ in fake.requests if e == "videos" and "id" in p]
            self.assertEqual(sizes, [50, 50, 20])

        def test_fehler_kontingent(self):
            """Google-Fehler wird mit Grund und deutschem Hinweis gemeldet"""
            fake = FakeGoogle(errors={("search", "*"): [(403, "quotaExceeded")]})
            with quiet(), self.assertRaises(ApiError) as caught:
                collect(YouTube("k", fake), cfg, now)
            text = str(caught.exception)
            self.assertIn("quotaExceeded", text)
            self.assertIn("Tageskontingent", text)
            self.assertNotIn("<b>", text)

        def test_trends_fehlen_ist_kein_abbruch(self):
            """Fehlt die Trends-Liste (400/404), läuft die Suche trotzdem"""
            fake = FakeGoogle(errors={("videos", "mostPopular"): [(400, "videoChartNotFound")]})
            with quiet():
                report = collect(YouTube("k", fake), cfg, now, False)
            self.assertIn("videoChartNotFound", report["chart"]["error"])
            self.assertEqual(len(report["videos"]), 3)

        def test_schluessel_ungueltig_bricht_ab(self):
            """Ungültiger Schlüssel beendet den Lauf schon bei der ersten Anfrage"""
            fake = FakeGoogle(errors={("videos", "mostPopular"): [(400, "API_KEY_INVALID")]})
            with quiet(), self.assertRaises(ApiError) as caught:
                collect(YouTube("k", fake), cfg, now)
            self.assertIn(KEY_ENV, str(caught.exception))
            self.assertEqual(len(fake.requests), 1)

        def test_wiederholung_bei_503(self):
            """Vorübergehende Google-Fehler (5xx) werden wiederholt"""
            fake = FakeGoogle(errors={("search", "roblox story deutsch"): [(503, "backendError")]})
            with quiet():
                report = collect(YouTube("k", fake), cfg, now, False)
            self.assertEqual(sum(1 for e, _, _ in fake.requests if e == "search"), 3)
            self.assertEqual(len(report["videos"]), 3)

        def test_proxy_fehler(self):
            """Abgelehnte Proxy-Verbindung ergibt eine verständliche Meldung"""
            def refuse(req, timeout=None):
                raise urllib.error.URLError(OSError("Tunnel connection failed: 403 Forbidden"))
            with quiet(), self.assertRaises(NetError) as caught:
                YouTube("k", refuse).get("videos", chart_params(cfg))
            self.assertIn("Netzwerk-Proxy", str(caught.exception))

        def test_ende_zu_ende(self):
            """Kommandozeile: schreibt die JSON-Datei und druckt die Tabelle, ohne den Schlüssel zu zeigen"""
            with tempfile.TemporaryDirectory() as tmp:
                out = Path(tmp) / "trends" / "heute.json"
                args = parse_args(["--config", str(write_config(tmp, cfg)), "--out", str(out)])
                with mock.patch.dict(os.environ, {KEY_ENV: "geheimer-test-schluessel"}), quiet() as (so, se):
                    self.assertEqual(run(args, urlopen=FakeGoogle(), now=now), 0)
                data = json.loads(out.read_text(encoding="utf-8"))
                self.assertEqual((data["generated_at"], data["date"]), ("2026-12-18T12:00:00Z", "2026-12-18"))
                self.assertIn("vom 18.12.2026", so.getvalue())
                self.assertEqual(data["videos"][0]["id"], "CCCCCCCCCCC")
                self.assertIn("Aufr./Std.", so.getvalue())
                self.assertIn("20.000", so.getvalue())
                self.assertNotIn("geheimer-test-schluessel", so.getvalue() + se.getvalue())

        def test_fehlender_schluessel(self):
            """Ohne GOOGLE_API_KEY: klare Meldung und Exit-Code 2"""
            with tempfile.TemporaryDirectory() as tmp:
                args = parse_args(["--config", str(write_config(tmp, cfg)), "--out", str(Path(tmp) / "x.json")])
                env = {k: v for k, v in os.environ.items() if k != KEY_ENV}
                with mock.patch.dict(os.environ, env, clear=True), quiet() as (_, se), \
                        self.assertRaises(SystemExit) as caught:
                    run(args, urlopen=FakeGoogle())
                self.assertEqual(caught.exception.code, 2)
                self.assertIn(KEY_ENV, se.getvalue())

        def test_probelauf(self):
            """--dry-run: Anfragen und Kontingent ohne Netzwerk"""
            def no_network(req, timeout=None):
                raise AssertionError("Netzwerk im Probelauf benutzt")
            with tempfile.TemporaryDirectory() as tmp:
                args = parse_args(["--dry-run", "--config", str(write_config(tmp, cfg))])
                with quiet() as (so, _):
                    self.assertEqual(run(args, urlopen=no_network, now=now), 0)
            text = so.getvalue()
            self.assertEqual(text.count("search.list – "), 2)
            self.assertIn("publishedAfter=2026-12-11T12:00:00Z", text)
            self.assertIn("212 von 10.000", text)  # 2×100 + 1 Trends + 1 Details + 10 Kommentare

        def test_kaputte_config(self):
            """Falsche Werte in der Konfiguration werden alle genannt (Exit-Code 2)"""
            with tempfile.TemporaryDirectory() as tmp:
                path = write_config(tmp, {"region": "Deutschland", "language": "de", "days": 0, "queries": []})
                with quiet() as (_, se), self.assertRaises(SystemExit) as caught:
                    load_config(path)
            self.assertEqual(caught.exception.code, 2)
            for key in ("region", "days", "max_per_query", "queries"):
                self.assertIn(key, se.getvalue())
            for days in (float("inf"), float("nan"), 10 ** 6):  # früher Absturz mit Traceback
                with tempfile.TemporaryDirectory() as tmp:
                    path = write_config(tmp, {**cfg, "days": days})
                    with quiet() as (_, se), self.assertRaises(SystemExit) as caught:
                        load_config(path)
                self.assertEqual(caught.exception.code, 2, days)
                self.assertIn("days", se.getvalue())

        def test_schreibfehler_ohne_reste(self):
            """Scheitert das Schreiben, bleibt keine halbe .tmp-Datei liegen"""
            with tempfile.TemporaryDirectory() as tmp:
                target = Path(tmp) / "ordner.json"
                target.mkdir()  # Ziel ist ein Ordner → os.replace scheitert
                with self.assertRaises(OSError):
                    write_json(target, {"a": 1})
                self.assertEqual([p.name for p in Path(tmp).iterdir()], ["ordner.json"])

        def test_config_datei(self):
            """studio/config.json ist gültig"""
            if not CONFIG_PATH.exists():
                self.skipTest("studio/config.json fehlt")
            with quiet():
                loaded = load_config(CONFIG_PATH)
            self.assertTrue(loaded["queries"])

    suite = unittest.defaultTestLoader.loadTestsFromTestCase(Tests)
    result = unittest.TextTestRunner(verbosity=2, stream=sys.stdout).run(suite)
    print("Selbsttest bestanden." if result.wasSuccessful() else "Selbsttest FEHLGESCHLAGEN.")
    return 0 if result.wasSuccessful() else 1


if __name__ == "__main__":
    sys.exit(main())
