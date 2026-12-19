#!/usr/bin/env python3
"""Zugang zur YouTube-API für das Studio (nur Python-Standardbibliothek).

- get_access_token(): holt per Refresh-Token einen OAuth-Zugriffstoken. Er gilt ca. 1 Stunde,
  wird nur im laufenden Prozess gemerkt und nie ausgegeben oder gespeichert.
- api_get(): GET auf die YouTube Data API v3 (wiederholt bei 5xx und Netzwerkfehlern).
- analytics_get(): GET auf die YouTube Analytics API (eigene Zahlen, Zuschauerbindung); braucht
  yt-analytics.readonly oder youtube.readonly.
- http_request(), send(), api_error(): gemeinsame HTTP-Hilfen für upload.py, stats.py und google_check.py.

Direkt aufgerufen prüft das Skript den Zugang:
  python3 studio/yt_auth.py             # Token holen, Rechte und Kanalname zeigen (1 Quota-Einheit)
  python3 studio/yt_auth.py --dry-run   # nur prüfen, ob die Variablen gesetzt sind (kein Netzwerk)
Alles zusammen (auch Statistik und Trends-Schlüssel): python3 studio/google_check.py
"""
from __future__ import annotations

import argparse
import http.client
import json
import os
import random
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

TOKEN_URL = "https://oauth2.googleapis.com/token"
API_BASE = "https://www.googleapis.com/youtube/v3"
UPLOAD_BASE = "https://www.googleapis.com/upload/youtube/v3"
ANALYTICS_BASE = "https://youtubeanalytics.googleapis.com/v2"

SCOPE_UPLOAD = "https://www.googleapis.com/auth/youtube.upload"
SCOPE_READONLY = "https://www.googleapis.com/auth/youtube.readonly"
SCOPE_ANALYTICS = "https://www.googleapis.com/auth/yt-analytics.readonly"  # optional: Statistik/Zuschauerbindung
SCOPES_ANALYTICS = {SCOPE_ANALYTICS, "https://www.googleapis.com/auth/yt-analytics-monetary.readonly"}
GUIDE = "studio/GOOGLE-VERBINDEN.md"
# Diese Scopes schließen Upload und Lesen mit ein.
_SCOPES_FULL = {"https://www.googleapis.com/auth/youtube",
                "https://www.googleapis.com/auth/youtube.force-ssl"}
ENV_VARS = ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")

MAX_RETRIES = 5
RETRY_STATUS = {429, 500, 502, 503, 504}
NETWORK_ERRORS = (OSError, http.client.HTTPException)

EXIT_ERROR, EXIT_CONFIG, EXIT_AUTH = 1, 2, 3

SETUP_HELP = """\
Benötigte Umgebungsvariablen (Werte werden nie ausgegeben; Anleitung: studio/GOOGLE-VERBINDEN.md):
  YT_CLIENT_ID       Client ID, Typ „Webanwendung“                      → Teil 3, Schritte 10–12
  YT_CLIENT_SECRET   Client secret dieses Clients                       → Teil 3, Schritt 12
  YT_REFRESH_TOKEN   Refresh token des Kanals (OAuth Playground)        → Teil 4
                     mit den Scopes https://www.googleapis.com/auth/youtube.upload
                                    https://www.googleapis.com/auth/youtube.readonly
                                    https://www.googleapis.com/auth/yt-analytics.readonly
                     (der dritte ist für Statistik und Zuschauerbindung; ohne ihn klappen
                     Hochladen und Lesen trotzdem)
Eintragen als Umgebungsvariablen der Cloud-Umgebung (Teil 5) – nie in den Chat.
Alles auf einmal prüfen (auch Statistik und Trends-Schlüssel): python3 studio/google_check.py

Wichtig:
  - Steht die App im Google-Cloud-Projekt noch auf „Testing“, laufen Refresh-Tokens nach 7 Tagen ab
    → Teil 3, Schritt 9 („Publish app“ → In production), danach Teil 4 und 5 wiederholen.
  - Sichtbarkeit neuer Uploads: "privacy" in studio/config.json. (Laut der offiziellen Beschreibung
    der YouTube Data API, Stand 12/2026, sind Uploads ungeprüfter Projekte nicht mehr auf „privat“
    beschränkt.)

Exit-Codes: 0 = ok, 1 = Netzwerk-/API-Fehler, 2 = Konfiguration fehlt oder ist ungültig,
            3 = Anmeldung abgelehnt (invalid_grant, invalid_client, unauthorized_client,
                fehlendes Recht)

Nur für Tests: YT_TOKEN_URL, YT_API_BASE, YT_UPLOAD_BASE und YT_ANALYTICS_BASE ersetzen die
Google-Adressen (erlaubt sind nur Adressen auf localhost/127.0.0.1)."""


class YtError(Exception):
    """Fehler mit deutscher Meldung; exit_code nutzen die Skripte als Rückgabewert."""
    exit_code = EXIT_ERROR


class ConfigError(YtError):
    exit_code = EXIT_CONFIG


class AuthError(YtError):
    exit_code = EXIT_AUTH

    def __init__(self, message: str, reason: str = ""):
        super().__init__(message)
        self.reason = reason  # z. B. invalid_grant, invalid_client, unauthorized_client, scope


class ApiError(YtError):
    def __init__(self, message: str, status: int | None = None, reasons=()):
        super().__init__(message)
        self.status = status
        self.reasons = list(reasons)


def log(message: str) -> None:
    print(message, file=sys.stderr, flush=True)


def fail(err: BaseException) -> int:
    log(f"FEHLER: {err}")
    return getattr(err, "exit_code", EXIT_ERROR)


# ---------------------------------------------------------------- Adressen
_LOCAL_HOSTS = {"localhost", "127.0.0.1", "::1"}


def _endpoint(env_name: str, default: str) -> str:
    value = os.environ.get(env_name, "").strip()
    if not value:
        return default
    try:
        parsed = urllib.parse.urlsplit(value)
        host = parsed.hostname
    except ValueError:
        parsed, host = None, None
    if parsed is None or parsed.scheme not in ("http", "https") or host not in _LOCAL_HOSTS:
        raise ConfigError(
            f"{env_name} ist nur für Tests gedacht und darf nur auf localhost/127.0.0.1 zeigen. "
            f"Für echte Uploads die Variable {env_name} entfernen.")
    return value.rstrip("/")


def token_url() -> str:
    return _endpoint("YT_TOKEN_URL", TOKEN_URL)


def api_base() -> str:
    return _endpoint("YT_API_BASE", API_BASE)


def upload_base() -> str:
    return _endpoint("YT_UPLOAD_BASE", UPLOAD_BASE)


def analytics_base() -> str:
    return _endpoint("YT_ANALYTICS_BASE", ANALYTICS_BASE)


# ---------------------------------------------------------------- HTTP
class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """3xx nie folgen: 308 heißt beim Upload „Resume Incomplete“, nicht Umleitung."""

    def redirect_request(self, *args, **kwargs):
        return None


# build_opener übernimmt HTTPS_PROXY/NO_PROXY aus der Umgebung und prüft TLS normal.
_OPENER = urllib.request.build_opener(_NoRedirect())


def http_request(method: str, url: str, headers: dict | None = None, data: bytes | None = None,
                 timeout: float = 60):
    """Eine Anfrage senden. Gibt (Status, Header, Body) zurück, auch bei 3xx/4xx/5xx.

    Netzwerkfehler werden als OSError/HTTPException weitergereicht (siehe NETWORK_ERRORS)."""
    req = urllib.request.Request(url, data=data, headers=headers or {}, method=method)
    try:
        with _OPENER.open(req, timeout=timeout) as resp:
            return resp.status, resp.headers, resp.read()
    except urllib.error.HTTPError as err:
        try:
            body = err.read()
        except Exception:  # noqa: BLE001 – Body ist nur für die Fehlermeldung
            body = b""
        return err.code, err.headers or {}, body


def backoff(attempt: int) -> float:
    """Exponentielle Wartezeit mit Zufall: ~1, 2, 4, 8, 16 s (+0–1 s)."""
    return min(2 ** (attempt - 1), 32) + random.random()


def send(method: str, url: str, headers: dict | None = None, data: bytes | None = None, *,
         auth: bool = True, action: str = "Anfrage", timeout: float = 60):
    """Anfrage mit Wiederholung bei 5xx/429/Netzwerkfehlern (max. MAX_RETRIES, exponentielles
    Warten) und einmaliger Token-Erneuerung bei 401. Gibt (Status, Header, Body) zurück."""
    attempt, refreshed = 0, False
    while True:
        hdrs = dict(headers or {})
        if auth:
            hdrs["Authorization"] = "Bearer " + get_access_token()
        try:
            status, resp_headers, body = http_request(method, url, hdrs, data, timeout)
            problem = f"HTTP {status}"
        except NETWORK_ERRORS as exc:
            status, resp_headers, body, problem = 0, {}, b"", f"Verbindungsfehler ({exc})"
        if status == 401 and auth and not refreshed:
            refreshed = True
            get_access_token(force_refresh=True)
            continue
        if (status == 0 or status in RETRY_STATUS) and attempt < MAX_RETRIES:
            attempt += 1
            wait = backoff(attempt)
            log(f"{action}: {problem} – neuer Versuch in {wait:.0f} s ({attempt}/{MAX_RETRIES}) …")
            time.sleep(wait)
            continue
        if status == 0:
            host = urllib.parse.urlsplit(url).hostname
            raise YtError(f"{action}: keine Verbindung zu {host} – {problem}.")
        return status, resp_headers, body


# ---------------------------------------------------------------- Fehlertexte
_QUOTA = ("Das Tageskontingent der YouTube-API (10.000 Einheiten) ist aufgebraucht. Es wird um "
          "Mitternacht pazifischer Zeit zurückgesetzt (meist 9:00 Uhr deutscher Zeit).")
_SCOPES = (f"Dem Token fehlt ein Recht. {GUIDE}, Teil 4 ab Schritt 3 wiederholen (alle 3 Adressen "
           f"eintragen, in Schritt 6 alle Haken setzen), dann in Teil 5 YT_REFRESH_TOKEN ersetzen.")
_API_OFF = (f"Die „YouTube Data API v3“ ist im Google-Cloud-Projekt nicht aktiviert ({GUIDE}, Teil 1, "
            "Schritt 4; danach ein paar Minuten warten).")
_NO_CHANNEL = (f"Dieses Google-Konto hat keinen YouTube-Kanal. {GUIDE}, Teil 4 wiederholen, dabei mit dem "
               "Konto des Kanals anmelden und den Kanal auswählen (Schritt 4), dann Teil 5.")
HINTS = {
    "quotaExceeded": _QUOTA,
    "dailyLimitExceeded": _QUOTA,
    "rateLimitExceeded": "Zu viele Anfragen in kurzer Zeit – später erneut versuchen.",
    "userRateLimitExceeded": "Zu viele Anfragen in kurzer Zeit – später erneut versuchen.",
    "uploadLimitExceeded": "Das Upload-Limit dieses Kanals für heute ist erreicht. Morgen erneut versuchen.",
    "insufficientPermissions": _SCOPES,
    "ACCESS_TOKEN_SCOPE_INSUFFICIENT": _SCOPES,
    "accessNotConfigured": _API_OFF,
    "SERVICE_DISABLED": _API_OFF,
    "youtubeSignupRequired": _NO_CHANNEL,
    "authError": "Der Zugriffstoken wurde abgelehnt. Prüfe YT_CLIENT_ID, YT_CLIENT_SECRET und YT_REFRESH_TOKEN.",
    "invalidTitle": "Ungültiger Titel (max. 100 Zeichen, keine < oder >).",
    "invalidDescription": "Ungültige Beschreibung (max. 5000 Bytes, keine < oder >).",
    "invalidTags": "Ungültige Tags (zusammen max. 500 Zeichen).",
    "invalidCategoryId": "Ungültige Kategorie: category_id in studio/config.json prüfen (\"1\" = Film & Animation).",
    "invalidPublishAt": "Ungültiger Zeitpunkt: --publish-at muss in der Zukunft liegen und geht nur mit private.",
}


def error_details(body: bytes) -> tuple[str, list[str]]:
    """(Meldung, Gründe) aus einer Google-Fehlerantwort lesen."""
    try:
        data = json.loads(body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        return body.decode("utf-8", "replace").strip()[:300], []
    if not isinstance(data, dict):
        return str(data)[:300], []
    err = data.get("error")
    if isinstance(err, str):  # OAuth-Stil: {"error": "invalid_grant", "error_description": "…"}
        return str(data.get("error_description") or err), [err]
    if not isinstance(err, dict):
        return json.dumps(data, ensure_ascii=False)[:300], []
    reasons = [e.get("reason") for e in err.get("errors") or [] if isinstance(e, dict) and e.get("reason")]
    reasons += [d.get("reason") for d in err.get("details") or [] if isinstance(d, dict) and d.get("reason")]
    return str(err.get("message") or ""), reasons


def api_error(status: int, body: bytes, action: str) -> ApiError:
    message, reasons = error_details(body)
    text = f"{action} fehlgeschlagen (HTTP {status}"
    text += f", {', '.join(reasons)})" if reasons else ")"
    if message:
        text += f": {message}"
    hint = next((HINTS[r] for r in reasons if r in HINTS), "")
    if hint:
        text += f"\n→ {hint}"
    return ApiError(text, status, reasons)


# ---------------------------------------------------------------- Token
_cache: dict = {"token": None, "expires": 0.0, "scopes": set()}


def missing_env() -> list[str]:
    return [name for name in ENV_VARS if not os.environ.get(name, "").strip()]


def _missing_env_error(missing: list[str]) -> ConfigError:
    return ConfigError(
        "Fehlende Umgebungsvariable(n): " + ", ".join(missing) + "\n"
        "→ In den Einstellungen der Cloud-Umgebung als Umgebungsvariable eintragen "
        f"({GUIDE}: Client ID/Secret Teil 3, Refresh-Token Teil 4, Eintragen Teil 5). "
        "Neue Werte gelten erst in einer neuen Sitzung.")


def get_access_token(require=(), force_refresh: bool = False) -> str:
    """OAuth-Zugriffstoken per Refresh-Token (YT_CLIENT_ID/YT_CLIENT_SECRET/YT_REFRESH_TOKEN).

    require: Scopes, die der Token haben muss (z. B. [SCOPE_UPLOAD]); sonst AuthError.
    Wirft ConfigError bei fehlenden Variablen, AuthError bei abgelaufenem/widerrufenem Token,
    YtError (Exit 1) bei Netzwerkfehlern oder einer Störung des Google-Anmeldeservers (5xx/429)."""
    missing = missing_env()
    if missing:
        raise _missing_env_error(missing)
    if force_refresh or not _cache["token"] or time.time() > _cache["expires"] - 60:
        _cache.update(_refresh())
    _check_scopes(_cache["scopes"], require)
    return _cache["token"]


def granted_scopes() -> set:
    """Scopes des zuletzt geholten Tokens (leer, falls Google keine genannt hat)."""
    return set(_cache["scopes"])


def has_scope(granted: set, scope: str) -> bool:
    return scope in granted or bool(granted & _SCOPES_FULL)


def _refresh() -> dict:
    form = urllib.parse.urlencode({
        "client_id": os.environ["YT_CLIENT_ID"].strip(),
        "client_secret": os.environ["YT_CLIENT_SECRET"].strip(),
        "refresh_token": os.environ["YT_REFRESH_TOKEN"].strip(),
        "grant_type": "refresh_token",
    }).encode("ascii")
    status, _, body = send("POST", token_url(),
                           {"Content-Type": "application/x-www-form-urlencoded", "Accept": "application/json"},
                           form, auth=False, action="Anmeldung bei Google", timeout=30)
    if status != 200:
        raise _token_error(status, body)
    try:
        data = json.loads(body.decode("utf-8"))
        token = str(data["access_token"])
        lifetime = float(data.get("expires_in") or 3600)
    except (ValueError, KeyError, TypeError, AttributeError, UnicodeDecodeError):
        raise AuthError("Die Antwort des Google-Anmeldeservers enthält keinen Zugriffstoken.") from None
    return {"token": token, "expires": time.time() + lifetime,
            "scopes": set(str(data.get("scope") or "").split())}


def _token_error(status: int, body: bytes) -> YtError:
    message, reasons = error_details(body)
    code = reasons[0] if reasons else ""
    google = f" (Google: {message})" if message and message != code else ""
    if status == 429 or status >= 500:  # Störung bei Google, kein Problem mit den Zugangsdaten → Exit 1
        return YtError(f"Der Google-Anmeldeserver ist gerade gestört (HTTP {status}){google}. "
                       "Das ist meist vorübergehend – später erneut versuchen.")
    if code == "invalid_grant":
        return AuthError(
            f"Anmeldung abgelehnt (invalid_grant): Der Refresh-Token (YT_REFRESH_TOKEN) ist abgelaufen "
            f"oder wurde widerrufen{google}.\n"
            "Häufigster Grund: Die App im Google-Cloud-Projekt (Google Auth Platform) steht noch im Modus "
            "„Testing“ – dann laufen Refresh-Tokens nach 7 Tagen ab.\n"
            f"→ Lösung: {GUIDE}, Teil 3, Schritt 9 („Publish app“ → In production), dann Teil 4 wiederholen "
            "und in Teil 5 nur YT_REFRESH_TOKEN ersetzen.\n"
            "Andere mögliche Gründe: Zugriff unter myaccount.google.com/permissions entfernt, Token "
            "6 Monate nicht benutzt, oder er wurde mit einem anderen OAuth-Client erzeugt.", code)
    if code == "invalid_client":
        return AuthError(
            f"Anmeldung abgelehnt (invalid_client): YT_CLIENT_ID oder YT_CLIENT_SECRET ist falsch{google}.\n"
            f"→ Beide Werte neu eintragen ({GUIDE}, Teil 5; Secret verloren: in Teil 3 beim Client ein neues "
            "anlegen), dann Teil 4 mit genau diesem Client.", code)
    if code == "unauthorized_client":
        return AuthError(
            f"Anmeldung abgelehnt (unauthorized_client): Der Refresh-Token gehört zu einem anderen "
            f"OAuth-Client{google}.\n"
            f"→ {GUIDE}, Teil 4 wiederholen (Schritt 2: Haken bei „Use your own OAuth credentials“ mit genau "
            "diesem Client), dann Teil 5.", code)
    detail = f", {code}" if code else ""
    return AuthError(f"Anmeldung bei Google abgelehnt (HTTP {status}{detail}){google}.", code)


def _check_scopes(granted: set, require) -> None:
    if not granted:  # Google hat keine Scopes genannt → die API entscheidet
        return
    missing = [s for s in require if not has_scope(granted, s)]
    if missing:
        raise AuthError(
            "Dem Refresh-Token fehlt ein Recht (Scope): " + ", ".join(missing) + "\n"
            f"→ {GUIDE}, Teil 4 ab Schritt 3 wiederholen und alle 3 Adressen angeben ({SCOPE_UPLOAD} "
            f"{SCOPE_READONLY} {SCOPE_ANALYTICS}), in Schritt 6 alle Haken setzen, dann in Teil 5 "
            "YT_REFRESH_TOKEN ersetzen.", "scope")


# ---------------------------------------------------------------- API
api_calls = 0  # Anzahl erfolgreicher API-Aufrufe (list-Aufrufe kosten je 1 Quota-Einheit)


def api_get(resource: str, params: dict, action: str) -> dict:
    """GET {api_base}/{resource}?params mit OAuth. Wirft ApiError mit deutscher Erklärung."""
    global api_calls
    url = f"{api_base()}/{resource}?{urllib.parse.urlencode(params)}"
    status, _, body = send("GET", url, {"Accept": "application/json"}, action=action)
    if status != 200:
        raise api_error(status, body, action)
    try:
        data = json.loads(body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        data = None
    if not isinstance(data, dict):
        raise ApiError(f"{action}: Die Antwort von YouTube ist kein gültiges JSON-Objekt.", status)
    api_calls += 1
    return data


_ANALYTICS_OFF = {"accessNotConfigured", "SERVICE_DISABLED"}
_ANALYTICS_RIGHT = {"insufficientPermissions", "ACCESS_TOKEN_SCOPE_INSUFFICIENT", "forbidden"}


def has_analytics(granted: set) -> bool:
    """Darf der Token Statistiken lesen? Google nimmt dafür yt-analytics.readonly – laut Doku auch youtube.readonly."""
    return bool(granted & SCOPES_ANALYTICS)


def analytics_get(params: dict, action: str = "Statistik abfragen") -> dict:
    """GET {analytics_base}/reports?params (YouTube Analytics API) mit OAuth. ApiError mit deutscher Erklärung."""
    url = f"{analytics_base()}/reports?{urllib.parse.urlencode(params)}"
    status, _, body = send("GET", url, {"Accept": "application/json"}, action=action)
    if status != 200:
        err = api_error(status, body, action)
        why = ", ".join(err.reasons) or f"HTTP {status}"
        if _ANALYTICS_OFF & set(err.reasons):
            raise ApiError(f"{action}: Die „YouTube Analytics API“ ist im Google-Cloud-Projekt nicht aktiviert "
                           f"({why}).\n→ {GUIDE}, Teil 1, Schritt 5; danach ein paar Minuten warten.",
                           status, err.reasons)
        if _ANALYTICS_RIGHT & set(err.reasons):
            raise ApiError(f"{action}: Dem Zugang fehlt das Recht für Statistiken ({why}).\n→ {_SCOPES}",
                           status, err.reasons)
        raise err
    try:
        data = json.loads(body.decode("utf-8"))
    except (ValueError, UnicodeDecodeError):
        data = None
    if not isinstance(data, dict):
        raise ApiError(f"{action}: Die Antwort der YouTube Analytics API ist kein gültiges JSON-Objekt.", status)
    return data


# ---------------------------------------------------------------- argparse auf Deutsch
_ARGPARSE_DE = {
    "usage: ": "Aufruf: ",
    "options": "Optionen",
    "optional arguments": "Optionen",
    "positional arguments": "Argumente",
    "show this help message and exit": "Diese Hilfe anzeigen und beenden",
    "%(prog)s: error: %(message)s\n": "%(prog)s: Fehler: %(message)s\n",
    "the following arguments are required: %s": "Diese Angaben fehlen: %s",
    "unrecognized arguments: %s": "Unbekannte Argumente: %s",
    "argument %(argument_name)s: %(message)s": "Argument %(argument_name)s: %(message)s",
    "invalid choice: %(value)r (choose from %(choices)s)": "ungültige Auswahl: %(value)r (möglich: %(choices)s)",
    "expected one argument": "erwartet einen Wert",
    "invalid %(type)s value: %(value)r": "ungültiger Wert: %(value)r",
}


def german_argparse() -> None:
    """Eingebaute argparse-Texte (Hilfe, Fehlermeldungen) ins Deutsche übersetzen."""
    original = getattr(argparse, "_", None)
    if not callable(original) or getattr(original, "studio_de", False):
        return

    def translate(text):
        return _ARGPARSE_DE.get(text) or original(text)

    translate.studio_de = True
    argparse._ = translate


# ---------------------------------------------------------------- CLI
def main(argv=None) -> int:
    german_argparse()
    ap = argparse.ArgumentParser(
        description="Prüft den Zugang zu deinem YouTube-Kanal (OAuth per Refresh-Token).",
        epilog=SETUP_HELP, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true",
                    help="nur prüfen, ob die Umgebungsvariablen gesetzt sind (kein Netzwerk)")
    args = ap.parse_args(argv)
    try:
        for name in ENV_VARS:
            print(f"{name}: {'gesetzt' if os.environ.get(name, '').strip() else 'FEHLT'}")
        missing = missing_env()
        if missing:
            raise _missing_env_error(missing)
        if args.dry_run:
            print("Alle Variablen sind gesetzt (Testlauf, keine Verbindung aufgebaut).")
            return 0
        get_access_token()
        granted = granted_scopes()
        print("Anmeldung bei Google: OK")
        for label, scope in (("Hochladen (youtube.upload)", SCOPE_UPLOAD),
                             ("Lesen (youtube.readonly)", SCOPE_READONLY)):
            state = "unbekannt" if not granted else ("ja" if has_scope(granted, scope) else "NEIN")
            print(f"Recht {label}: {state}")
        state = ("unbekannt" if not granted else "ja" if has_analytics(granted)
                 else f"nein (freiwillig – für Statistik und Zuschauerbindung: {GUIDE}, Teil 4)")
        print(f"Recht Statistik (yt-analytics.readonly): {state}")
        if granted and not has_scope(granted, SCOPE_READONLY):
            raise AuthError(f"Ohne Lese-Recht kann der Kanal nicht abgefragt werden.\n→ {_SCOPES}")
        data = api_get("channels", {"part": "snippet", "mine": "true"}, "Kanal abfragen")
        items = data.get("items") or []
        if not items:
            raise ApiError(_NO_CHANNEL)
        channel = items[0]
        title = (channel.get("snippet") or {}).get("title", "?")
        print(f"Verbunden mit Kanal: „{title}“ (ID {channel.get('id', '?')})")
        if granted and not has_scope(granted, SCOPE_UPLOAD):
            raise AuthError(f"Hochladen ist mit diesem Token nicht erlaubt.\n→ {_SCOPES}")
        print("Zugang OK.")
        return 0
    except YtError as err:
        return fail(err)


if __name__ == "__main__":
    sys.exit(main())
