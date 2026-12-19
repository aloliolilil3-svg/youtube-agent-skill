#!/usr/bin/env python3
"""Prüft den Google-Zugang des Studios – ohne je einen Wert anzuzeigen („Prüf meinen Google-Zugang“).

Benutzung (im Hauptordner des Repositorys):
  python3 studio/google_check.py               alles prüfen (2 YouTube-Einheiten + 1 Statistik-Abfrage
                                               + 1 Einheit für den Trends-Schlüssel)
  python3 studio/google_check.py --ohne-netz   nur Teil A: sind die 4 Werte da und sehen sie richtig aus?
  python3 studio/google_check.py --kanal NAME  anderer erwarteter Kanalname (Standard: Rryum)

Geprüft wird, was studio/GOOGLE-VERBINDEN.md (Teile 1–5) einrichtet:
  A  GOOGLE_API_KEY, YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN gesetzt? (nur „gesetzt“/„FEHLT“
     und Vermutungen zur Form, z. B. „vertauscht?“ – nie ein Wert)
  B  Anmeldung (Refresh-Token → Zugriffstoken), Rechte Hochladen / Lesen / Statistik, Kanalname
  C  Statistik und Zuschauerbindung: YouTube Analytics API (Aufrufe der letzten 28 Tage)
  D  Trends: GOOGLE_API_KEY gegen die YouTube Data API v3 (videos.list mostPopular)
Jede FEHLER-Zeile sagt mit „→ Wiederholen:“, welcher Teil von studio/GOOGLE-VERBINDEN.md zu machen ist;
eine Ursache wird nur einmal gemeldet (z. B. ein abgelaufener Token nur bei B, C wird dann übersprungen).
Ändert keine Datei, lädt nichts hoch. Alle Ausgaben werden zusätzlich auf die Werte der 4 Variablen und den
Zugriffstoken durchsucht und geschwärzt (***), falls Google sie je in eine Meldung schreiben sollte.

Exit-Codes: 0 = alles OK, 1 = mindestens ein Teil fehlt oder ist falsch.
Nur für Tests: YT_TOKEN_URL, YT_API_BASE, YT_ANALYTICS_BASE (nur localhost); YT_API_BASE gilt dann auch für
den Trends-Schlüssel.
"""
from __future__ import annotations

import argparse
import os
import sys
from datetime import date, timedelta

import trends
import yt_auth

NAMES = ("GOOGLE_API_KEY", "YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")
ID_END = ".apps.googleusercontent.com"
GUIDE = yt_auth.GUIDE
CHANNEL = "Rryum"
QUOTA = {"quotaExceeded", "dailyLimitExceeded", "rateLimitExceeded", "userRateLimitExceeded", "RATE_LIMIT_EXCEEDED"}
API_OFF = {"accessNotConfigured", "SERVICE_DISABLED"}
NO_RIGHT = {"insufficientPermissions", "ACCESS_TOKEN_SCOPE_INSUFFICIENT", "forbidden"}
KEY_WRONG = {"API_KEY_INVALID", "keyInvalid", "API_KEY_EXPIRED", "keyExpired"}
KEY_RESTRICTED = {"API_KEY_IP_ADDRESS_BLOCKED", "API_KEY_HTTP_REFERRER_BLOCKED", "API_KEY_ANDROID_APP_BLOCKED",
                  "API_KEY_IOS_APP_BLOCKED", "ipRefererBlocked"}

# Was zu wiederholen ist – (Text, Teile von GOOGLE-VERBINDEN.md)
FIX = {
    "alle_fehlen": ("Teil 5: die 4 Zeilen eintragen, auf „Save changes“ klicken und danach eine NEUE Sitzung in "
                    "„youtube-agent-skill“ starten (alte Sitzungen sehen neue Werte nicht).", [5]),
    "GOOGLE_API_KEY": ("Teil 2 (API-Schlüssel), dann in Teil 5 die Zeile GOOGLE_API_KEY=… eintragen; neue "
                       "Sitzung starten.", [2, 5]),
    "client_fehlt": ("Teil 3, Schritte 10–12 (Client anlegen, Client ID und Client secret notieren), dann Teil 4 "
                     "und Teil 5; neue Sitzung starten.", [3, 4, 5]),
    "YT_REFRESH_TOKEN": ("Teil 4 (Refresh token holen), dann in Teil 5 die Zeile YT_REFRESH_TOKEN=… eintragen; "
                         "neue Sitzung starten.", [4, 5]),
    "invalid_grant": ("Teil 3, Schritt 9 prüfen – dort muss „In production“ stehen, sonst läuft der Zugang alle "
                      "7 Tage ab. Dann Teil 4 wiederholen und in Teil 5 nur YT_REFRESH_TOKEN ersetzen; neue "
                      "Sitzung starten.", [3, 4, 5]),
    "invalid_client": ("Client ID und Client secret in Teil 5 neu eintragen (Secret verloren: in Teil 3 beim "
                       "Client ein neues anlegen), dann Teil 4 mit genau diesem Client und Teil 5; neue Sitzung "
                       "starten.", [3, 4, 5]),
    "unauthorized_client": ("Teil 4 wiederholen – in Schritt 2 unbedingt der Haken bei „Use your own OAuth "
                            "credentials“ mit deinen Werten –, dann Teil 5; neue Sitzung starten.", [4, 5]),
    "anmeldung": ("Teil 4 und Teil 5 wiederholen; neue Sitzung starten.", [4, 5]),
    "rechte": ("Teil 4 ab Schritt 3 wiederholen: alle 3 Adressen eintragen und in Schritt 6 alle Haken setzen, "
               "dann in Teil 5 YT_REFRESH_TOKEN ersetzen; neue Sitzung starten.", [4, 5]),
    "kein_kanal": ("Teil 4 wiederholen, dabei mit dem Konto anmelden, mit dem du Rryum verwaltest, und in "
                   "Schritt 4 Rryum wählen; dann Teil 5 (YT_REFRESH_TOKEN ersetzen), neue Sitzung starten.", [4, 5]),
    "falscher_kanal": ("Teil 4 wiederholen und in Schritt 4 Rryum wählen, dann in Teil 5 YT_REFRESH_TOKEN "
                       "ersetzen. (Ist der Kanal doch richtig, z. B. umbenannt: Claude Bescheid sagen.)", [4, 5]),
    "data_api_aus": ("Teil 1, Schritt 4 (YouTube Data API v3 einschalten, im Projekt rryum-autopilot); ein paar "
                     "Minuten warten und nochmal prüfen – kein neuer Eintrag nötig.", [1]),
    "analytics_aus": ("Teil 1, Schritt 5 (YouTube Analytics API einschalten); ein paar Minuten warten und nochmal "
                      "prüfen – kein neuer Eintrag nötig.", [1]),
    "schluessel_falsch": ("Teil 2: den Schlüssel noch einmal anzeigen lassen (Link aus Teil 2, Schritt 1), neu "
                          "kopieren und in Teil 5 die Zeile GOOGLE_API_KEY ersetzen; neue Sitzung starten.", [2, 5]),
    "schluessel_gesperrt": ("Teil 2, Schritt 5: beim Schlüssel unter „API restrictions“ YouTube Data API v3 "
                            "anhaken → Save; dann nochmal prüfen.", [2]),
    "schluessel_api_aus": ("Teil 1, Schritt 4 – in dem Projekt, in dem du den Schlüssel erstellt hast.", [1]),
    "schluessel_eingeschraenkt": ("Teil 2, Schritt 4: „Application restrictions“ auf „None“ stellen → Save; "
                                  "dann nochmal prüfen.", [2]),
    "kontingent": ("nichts – das Google-Tageslimit ist erreicht; morgen ab etwa 9 Uhr nochmal prüfen.", []),
    "netz": ("nichts – Google ist gerade nicht erreichbar; in ein paar Minuten nochmal prüfen.", []),
}


# ---------------------------------------------------------------- Ausgabe ohne Geheimnisse
def secrets() -> list[str]:
    values = [os.environ.get(n, "").strip() for n in (*NAMES, "GOOGLE_TTS_KEY")]
    values.append(str(yt_auth._cache.get("token") or ""))
    return sorted({v for v in values if len(v) >= 4}, key=len, reverse=True)


def redact(text: str) -> str:
    for value in secrets():
        text = text.replace(value, "***")
    return text


def say(text: str = "") -> None:
    print(redact(text), flush=True)


class Result:
    def __init__(self) -> None:
        self.failures: list[tuple[str, str]] = []  # (Teil des Checks, Schlüssel in FIX)

    def fail(self, part: str, line: str, fix: str) -> None:
        """Eine FEHLER-Zeile (nur die erste Zeile der Meldung) und was zu tun ist."""
        self.failures.append((part, fix))
        say(f"FEHLER {line.splitlines()[0] if line else ''}")
        text, parts = FIX[fix]
        say(f"  → Wiederholen ({GUIDE}): {text}" if parts else f"  → Zu tun: {text}")


# ---------------------------------------------------------------- A: Werte vorhanden?
def form_hints(name: str, value: str) -> list[str]:
    """Vermutungen zur Form eines Werts – der Wert selbst wird nie gezeigt."""
    hints = []
    if any(ch.isspace() for ch in value):
        hints.append("enthält ein Leerzeichen oder einen Zeilenumbruch")
    if value[0] in "\"'" or value[-1] in "\"'":
        hints.append("enthält ein Anführungszeichen")
    if any(value.upper().startswith(n + "=") for n in NAMES):
        hints.append("der Name steht doppelt drin (NAME=NAME=…)")
    if name == "YT_CLIENT_ID" and not value.endswith(ID_END):
        hints.append(f"sieht nicht wie eine Client ID aus (die endet auf {ID_END})")
    if name != "YT_CLIENT_ID" and value.endswith(ID_END):
        hints.append("sieht aus wie die Client ID – vertauscht?")
    if name != "YT_CLIENT_SECRET" and value.startswith("GOCSPX-"):
        hints.append("sieht aus wie das Client secret – vertauscht?")
    if name != "YT_REFRESH_TOKEN" and value.startswith(("ya29.", "4/", "1//")):
        hints.append("sieht aus wie ein Wert aus dem OAuth Playground – vertauscht?")
    if name == "YT_REFRESH_TOKEN" and value.startswith("ya29."):
        hints.append("sieht aus wie der Access token – gebraucht wird der Refresh token (Teil 4, Schritt 8)")
    if name == "YT_REFRESH_TOKEN" and value.startswith("4/"):
        hints.append("sieht aus wie der Authorization code – gebraucht wird der Refresh token (Teil 4, Schritt 8)")
    return hints


def part_a(result: Result) -> list[str]:
    say("== A: Sind die 4 Werte da? (ohne Netzwerk) ==")
    missing = []
    for name in NAMES:
        value = os.environ.get(name, "").strip()
        if not value:
            missing.append(name)
            say(f"{name}: FEHLT")
            continue
        hints = form_hints(name, value)
        say(f"{name}: gesetzt" + (" – Hinweis: " + "; ".join(hints) if hints else ""))
    if len(missing) == len(NAMES):
        result.fail("A", "Werte: keiner der 4 Werte ist in dieser Sitzung zu sehen.", "alle_fehlen")
    else:
        if "GOOGLE_API_KEY" in missing:
            result.fail("A", "Werte: GOOGLE_API_KEY fehlt (Trends).", "GOOGLE_API_KEY")
        if {"YT_CLIENT_ID", "YT_CLIENT_SECRET"} & set(missing):
            names = " und ".join(n for n in ("YT_CLIENT_ID", "YT_CLIENT_SECRET") if n in missing)
            result.fail("A", f"Werte: {names} fehlt.", "client_fehlt")
        elif "YT_REFRESH_TOKEN" in missing:
            result.fail("A", "Werte: YT_REFRESH_TOKEN fehlt.", "YT_REFRESH_TOKEN")
    if not missing:
        say("Alle 4 Werte gesetzt.")
    return missing


# ---------------------------------------------------------------- B: Anmeldung, Rechte, Kanal
def classify_api(err: yt_auth.YtError) -> str:
    reasons = set(getattr(err, "reasons", []) or [])
    if reasons & QUOTA:
        return "kontingent"
    if reasons & API_OFF:
        return "data_api_aus"
    if "youtubeSignupRequired" in reasons:
        return "kein_kanal"
    if reasons & NO_RIGHT:
        return "rechte"
    return "netz"


def part_b(result: Result, missing: list[str], channel_name: str) -> str | None:
    """Gibt die Kanal-ID zurück (oder None, wenn B nicht klappt)."""
    say("== B: Anmeldung, Rechte, Kanal (1 YouTube-Einheit) ==")
    if any(n in missing for n in yt_auth.ENV_VARS):
        say("übersprungen – erst die fehlenden Werte aus A eintragen.")
        return None
    try:
        yt_auth.get_access_token()
    except yt_auth.AuthError as err:
        fix = err.reason if err.reason in FIX else "anmeldung"
        result.fail("B", f"Anmeldung: {err}", fix)
        return None
    except yt_auth.ConfigError as err:  # z. B. YT_TOKEN_URL nicht auf localhost
        result.fail("B", f"Anmeldung: {err}", "anmeldung")
        return None
    except yt_auth.YtError as err:
        result.fail("B", f"Anmeldung: {err}", "netz")
        return None
    say("Anmeldung bei Google: OK")
    granted = yt_auth.granted_scopes()
    lacking = []
    for label, scope in (("Hochladen (youtube.upload)", yt_auth.SCOPE_UPLOAD),
                         ("Lesen (youtube.readonly)", yt_auth.SCOPE_READONLY)):
        state = "unbekannt" if not granted else ("ja" if yt_auth.has_scope(granted, scope) else "NEIN")
        if state == "NEIN":
            lacking.append(label.split(" ")[0])
        say(f"Recht {label}: {state}")
    state = "unbekannt" if not granted else ("ja" if yt_auth.has_analytics(granted) else "nein")
    say(f"Recht Statistik (yt-analytics.readonly): {state}" +
        (" – entscheidend ist der Test in C" if state == "nein" else ""))
    if lacking:
        result.fail("B", f"Rechte: {' und '.join(lacking)} ist mit diesem Zugang nicht erlaubt.", "rechte")
    try:
        items = yt_auth.api_get("channels", {"part": "snippet", "mine": "true"}, "Kanal abfragen").get("items") or []
    except yt_auth.YtError as err:
        result.fail("B", f"Kanal: {err}", classify_api(err))
        return None
    if not items:
        result.fail("B", "Kanal: Dieses Google-Konto hat keinen YouTube-Kanal.", "kein_kanal")
        return None
    channel = items[0]
    title = str((channel.get("snippet") or {}).get("title") or "?")
    say(f"Verbunden mit Kanal: „{title}“")
    if channel_name.casefold().replace(" ", "") not in title.casefold().replace(" ", ""):
        result.fail("B", f"Kanal: verbunden mit „{title}“, erwartet war „{channel_name}“.", "falscher_kanal")
    return str(channel.get("id") or "") or None


# ---------------------------------------------------------------- C: Statistik
def part_c(result: Result, channel_id: str | None) -> None:
    say("== C: Statistik und Zuschauerbindung (YouTube Analytics API, 1 Abfrage) ==")
    if not channel_id:
        say("übersprungen – erst B in Ordnung bringen.")
        return
    end = date.today() - timedelta(days=1)  # gestern: „heute“ ist in Kalifornien evtl. noch nicht da
    try:
        yt_auth.analytics_get({"ids": "channel==" + channel_id, "metrics": "views",
                               "startDate": (end - timedelta(days=28)).isoformat(), "endDate": end.isoformat()})
    except yt_auth.ApiError as err:
        reasons = set(err.reasons)
        fix = ("kontingent" if reasons & QUOTA else "analytics_aus" if reasons & API_OFF
               else "rechte" if reasons & NO_RIGHT or err.status == 403 else "netz")
        result.fail("C", f"Statistik/Zuschauerbindung: {err}", fix)
        return
    except yt_auth.YtError as err:
        result.fail("C", f"Statistik/Zuschauerbindung: {err}", "netz")
        return
    say("Statistik/Zuschauerbindung (YouTube Analytics API): OK")


# ---------------------------------------------------------------- D: Trends-Schlüssel
def part_d(result: Result, missing: list[str]) -> None:
    say("== D: Trends-Schlüssel (GOOGLE_API_KEY, 1 YouTube-Einheit) ==")
    key = os.environ.get("GOOGLE_API_KEY", "").strip()
    if not key:
        say("Trends (GOOGLE_API_KEY): FEHLT – siehe A.")
        return
    if os.environ.get("YT_API_BASE", "").strip():  # nur Tests: dieselbe lokale Adresse wie die YouTube-API
        trends.API_BASE = yt_auth.api_base() + "/"
    try:
        trends.YouTube(key).get("videos", {"part": "id", "chart": "mostPopular", "regionCode": "DE",
                                           "maxResults": 1})
    except trends.ApiError as err:
        reasons = set(err.reasons)
        fix = ("kontingent" if reasons & QUOTA else "schluessel_gesperrt" if "API_KEY_SERVICE_BLOCKED" in reasons
               else "schluessel_api_aus" if reasons & API_OFF else "schluessel_eingeschraenkt"
               if reasons & KEY_RESTRICTED else "schluessel_falsch" if reasons & KEY_WRONG or err.status in (400, 401)
               else "netz" if err.status >= 500 else "schluessel_falsch")
        result.fail("D", f"Trends (GOOGLE_API_KEY): {err}", fix)
        return
    except trends.TrendError as err:  # Netz
        result.fail("D", f"Trends (GOOGLE_API_KEY): {err}", "netz")
        return
    except yt_auth.ConfigError as err:
        result.fail("D", f"Trends (GOOGLE_API_KEY): {err}", "netz")
        return
    say("Trends (GOOGLE_API_KEY, YouTube Data API v3): OK")


def voice_note() -> None:
    """Nur für Claude: Würde die Stimme wegen des Schlüssels auf Google-TTS springen?"""
    try:
        import tts
        if tts.choose_engine("auto") == "google":
            say("HINWEIS FÜR CLAUDE: tts.py würde mit --engine auto jetzt Google-TTS nehmen. Der Schlüssel aus "
                "GOOGLE-VERBINDEN.md kann kein Text-to-Speech – die Stimme mit --engine piper erzeugen.")
    except Exception:  # noqa: BLE001 – nur ein Hinweis, darf die Prüfung nie stören
        pass


def summary(result: Result) -> int:
    say("== Ergebnis ==")
    if not result.failures:
        say("ERGEBNIS: alles OK – Kanal verbunden, Hochladen erlaubt, Statistik lesbar, Trends-Schlüssel OK. "
            "Kein Wert wurde angezeigt.")
        return 0
    parts = sorted({p for _, fix in result.failures for p in FIX[fix][1]})
    where = (f"zu wiederholen in {GUIDE}: " + ", ".join(f"Teil {p}" for p in parts)) if parts else \
        "kein Teil zu wiederholen (vorübergehend)"
    checks = ", ".join(dict.fromkeys(part for part, _ in result.failures))
    say(f"ERGEBNIS: nicht in Ordnung ({checks}) – {where}. Kein Wert wurde angezeigt.")
    return 1


def main(argv=None) -> int:
    yt_auth.german_argparse()
    ap = argparse.ArgumentParser(
        description="Prüft den Google-Zugang (studio/GOOGLE-VERBINDEN.md) – zeigt nie einen Wert an.",
        epilog="Exit-Codes: 0 = alles OK, 1 = mindestens ein Teil fehlt oder ist falsch.")
    ap.add_argument("--ohne-netz", action="store_true", help="nur prüfen, ob die 4 Werte da sind (kein Netzwerk)")
    ap.add_argument("--kanal", default=CHANNEL, help=f"erwarteter Kanalname (Standard: {CHANNEL})")
    args = ap.parse_args(argv)
    result = Result()
    try:
        missing = part_a(result)
        if not args.ohne_netz:
            channel_id = part_b(result, missing, args.kanal)
            part_c(result, channel_id)
            part_d(result, missing)
            voice_note()
        return summary(result)
    except KeyboardInterrupt:
        say("Abgebrochen.")
        return 130
    except Exception as err:  # noqa: BLE001 – unerwartet: nur den Typ zeigen, nie Inhalte
        say(f"FEHLER: unerwarteter Fehler ({type(err).__name__}) – bitte Claude Bescheid sagen.")
        return 1


if __name__ == "__main__":
    sys.exit(main())
