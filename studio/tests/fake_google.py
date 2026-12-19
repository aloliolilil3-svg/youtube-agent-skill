#!/usr/bin/env python3
"""Nachgebautes Google für Tests (nur 127.0.0.1): Token-Endpunkt, YouTube Data API, YouTube Analytics API.

Übernommen aus der geprüften Testumgebung der Anleitung studio/GOOGLE-VERBINDEN.md. Der Fall („mode“)
steht in MODE["wert"] (im selben Prozess, siehe start()) oder – beim Start als Skript – in einer Datei:
  python3 studio/tests/fake_google.py PORT MODUS-DATEI
Fälle: ok, invalid_grant, invalid_client, analytics_scope, no_upload, no_channel, data_api_off,
analytics_off, key_blocked, quota. Ein Refresh-Token, der mit „ya29.“ beginnt, ist immer invalid_grant.
"""
import json
import sys
import threading
import urllib.parse
from http.server import BaseHTTPRequestHandler, HTTPServer, ThreadingHTTPServer
from pathlib import Path

GOOD_KEY = "test-trends-schluessel-123"  # bewusst nicht in Googles Schlüssel-Form (Secret-Scanner)
ACCESS_TOKEN = "test-zugriffstoken-nie-zeigen"
CHANNEL_ID = "UCfakeRryum000000000000"
SCOPES_ALL = ("https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube.readonly "
              "https://www.googleapis.com/auth/yt-analytics.readonly")
SCOPES_NO_ANALYTICS = ("https://www.googleapis.com/auth/youtube.upload "
                       "https://www.googleapis.com/auth/youtube.readonly")
SCOPES_NO_UPLOAD = ("https://www.googleapis.com/auth/youtube.readonly "
                    "https://www.googleapis.com/auth/yt-analytics.readonly")
MODE = {"wert": "ok", "datei": None, "kanal": "Rryum"}
LOG: list = []  # (Methode, Pfad) jeder Anfrage


def google_error(code, reason, message, status="PERMISSION_DENIED", detail_reason=None):
    err = {"code": code, "message": message, "errors": [{"message": message, "domain": "global", "reason": reason}],
           "status": status}
    if detail_reason:
        err["details"] = [{"@type": "type.googleapis.com/google.rpc.ErrorInfo", "reason": detail_reason,
                           "domain": "googleapis.com", "metadata": {"service": "x.googleapis.com"}}]
    return code, {"error": err}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def mode(self):
        if MODE["datei"]:
            return Path(MODE["datei"]).read_text().strip()
        return MODE["wert"]

    def reply(self, code, data):
        body = json.dumps(data).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        LOG.append(("POST", self.path))
        mode = self.mode()
        length = int(self.headers.get("Content-Length") or 0)
        form = urllib.parse.parse_qs(self.rfile.read(length).decode())
        if self.path != "/token":
            return self.reply(404, {"error": "not_found"})
        if form.get("grant_type") != ["refresh_token"]:
            return self.reply(400, {"error": "unsupported_grant_type"})
        refresh = (form.get("refresh_token") or [""])[0]
        if mode == "invalid_grant" or refresh.startswith("ya29."):
            return self.reply(400, {"error": "invalid_grant",
                                    "error_description": "Token has been expired or revoked."})
        if mode == "invalid_client":
            return self.reply(401, {"error": "invalid_client", "error_description": "The OAuth client was not found."})
        scope = {"analytics_scope": SCOPES_NO_ANALYTICS, "no_upload": SCOPES_NO_UPLOAD}.get(mode, SCOPES_ALL)
        return self.reply(200, {"access_token": ACCESS_TOKEN, "expires_in": 3599, "scope": scope,
                                "token_type": "Bearer"})

    def do_GET(self):
        LOG.append(("GET", self.path))
        mode = self.mode()
        url = urllib.parse.urlsplit(self.path)
        query = urllib.parse.parse_qs(url.query)
        auth = self.headers.get("Authorization", "")
        if url.path == "/youtube/v3/channels":
            if auth != f"Bearer {ACCESS_TOKEN}":
                return self.reply(*google_error(401, "authError", "Invalid Credentials", "UNAUTHENTICATED"))
            if mode == "no_channel":
                return self.reply(200, {"kind": "youtube#channelListResponse", "items": []})
            if mode == "data_api_off":
                return self.reply(*google_error(403, "accessNotConfigured",
                                                "YouTube Data API v3 has not been used in project 123 before "
                                                "or it is disabled.",
                                                detail_reason="SERVICE_DISABLED"))
            if mode == "quota":
                return self.reply(*google_error(403, "quotaExceeded", "The request cannot be completed because you "
                                                "have exceeded your quota."))
            return self.reply(200, {"items": [{"id": CHANNEL_ID, "snippet": {"title": MODE["kanal"]}}]})
        if url.path == "/v2/reports":
            if auth != f"Bearer {ACCESS_TOKEN}":
                return self.reply(*google_error(401, "authError", "Invalid Credentials", "UNAUTHENTICATED"))
            ids = (query.get("ids") or [""])[0]
            if ids != f"channel=={CHANNEL_ID}" or not query.get("startDate") or not query.get("endDate"):
                return self.reply(*google_error(400, "badRequest", "bad ids/dates: " + ids, "INVALID_ARGUMENT"))
            if mode == "analytics_off":
                return self.reply(*google_error(403, "accessNotConfigured",
                                                "YouTube Analytics API has not been used in project 123 before "
                                                "or it is disabled.",
                                                detail_reason="SERVICE_DISABLED"))
            if mode == "analytics_scope":
                return self.reply(*google_error(403, "insufficientPermissions",
                                                "Request had insufficient authentication scopes.",
                                                detail_reason="ACCESS_TOKEN_SCOPE_INSUFFICIENT"))
            return self.reply(200, {"kind": "youtubeAnalytics#resultTable",
                                    "columnHeaders": [{"name": "views", "columnType": "METRIC", "dataType": "INTEGER"}],
                                    "rows": [[42]]})
        if url.path == "/youtube/v3/videos":
            key = self.headers.get("x-goog-api-key", "")
            if mode == "key_blocked":
                return self.reply(*google_error(403, "forbidden",
                                                "Requests to this API youtube method "
                                                "youtube.api.v3.V3DataVideoService.List are blocked.",
                                                detail_reason="API_KEY_SERVICE_BLOCKED"))
            if key != GOOD_KEY:
                return self.reply(*google_error(400, "badRequest", "API key not valid. Please pass a valid API key.",
                                                "INVALID_ARGUMENT", detail_reason="API_KEY_INVALID"))
            if query.get("chart") != ["mostPopular"]:
                return self.reply(*google_error(400, "badRequest", "expected chart=mostPopular", "INVALID_ARGUMENT"))
            return self.reply(200, {"items": [{"id": "vid1"}]})
        return self.reply(404, {"error": "not_found"})


def start():
    """Server im eigenen Thread starten; gibt (Server, Basis-Adresse) zurück."""
    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    server.daemon_threads = True
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_address[1]}"


if __name__ == "__main__":
    MODE["datei"] = sys.argv[2] if len(sys.argv) > 2 else str(Path(__file__).with_name("mode.txt"))
    HTTPServer(("127.0.0.1", int(sys.argv[1]) if len(sys.argv) > 1 else 8765), Handler).serve_forever()
