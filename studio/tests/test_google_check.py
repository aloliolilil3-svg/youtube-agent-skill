#!/usr/bin/env python3
"""Offline-Test für studio/google_check.py (und die Statistik-Teile von yt_auth.py) – ohne echtes Google.

Aufruf (im Repository-Ordner):  python3 studio/tests/test_google_check.py

studio/tests/fake_google.py spielt auf 127.0.0.1 Token-Endpunkt, YouTube Data API und YouTube Analytics API;
die Skripte bekommen dessen Adresse über YT_TOKEN_URL / YT_API_BASE / YT_ANALYTICS_BASE. Geprüft wird für
jeden Fehlerfall aus studio/GOOGLE-VERBINDEN.md, dass die richtige FEHLER-Zeile mit dem richtigen Teil zum
Wiederholen kommt – und dass nie ein Wert (Schlüssel, Secret, Token) in der Ausgabe steht.
"""
import contextlib
import io
import os
import subprocess
import sys
import unittest
from pathlib import Path
from unittest import mock

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(STUDIO))
try:
    import fake_google
    import google_check
    import tts
    import yt_auth
finally:
    sys.path.remove(str(STUDIO))
    sys.path.remove(str(HERE))

# Absichtlich kurze Fantasiewerte, die nicht wie echte Google-Geheimnisse aussehen (sonst schlägt der
# Secret-Scanner von GitHub beim Push an) – die Präfixe „GOCSPX-“, „1//“ und „ya29.“ reichen für die Hinweise.
GOOD = {
    "GOOGLE_API_KEY": fake_google.GOOD_KEY,
    "YT_CLIENT_ID": "123456789012-testclient.apps.googleusercontent.com",
    "YT_CLIENT_SECRET": "GOCSPX-test",
    "YT_REFRESH_TOKEN": "1//test-refresh",
}
PASTED_ACCESS_TOKEN = "ya29.test"
WRONG_KEY = "test-falscher-schluessel"
SECRETS = list(GOOD.values()) + [fake_google.ACCESS_TOKEN, PASTED_ACCESS_TOKEN, WRONG_KEY]
SERVER = BASE = None


def setUpModule():
    global SERVER, BASE
    SERVER, BASE = fake_google.start()


def tearDownModule():
    SERVER.shutdown()
    SERVER.server_close()


def environment(values):
    env = {k: v for k, v in os.environ.items()
           if k not in GOOD and not k.startswith("YT_") and k != "GOOGLE_TTS_KEY"}
    env.update(values)
    local = "127.0.0.1,localhost"
    env.update({"YT_TOKEN_URL": f"{BASE}/token", "YT_API_BASE": f"{BASE}/youtube/v3",
                "YT_ANALYTICS_BASE": f"{BASE}/v2", "NO_PROXY": local, "no_proxy": local,
                "PYTHONDONTWRITEBYTECODE": "1", "PYTHONIOENCODING": "utf-8"})
    return env


class GoogleCheckTest(unittest.TestCase):
    def check(self, mode="ok", values=None, *args, kanal="Rryum"):
        fake_google.MODE.update(wert=mode, kanal=kanal)
        fake_google.LOG.clear()
        r = subprocess.run([sys.executable, "-B", str(STUDIO / "google_check.py"), *args],
                           env=environment(GOOD if values is None else values), capture_output=True, text=True,
                           encoding="utf-8", timeout=120, cwd=STUDIO.parent)
        out = r.stdout + r.stderr
        for secret in SECRETS:
            self.assertNotIn(secret, out, "Ein Wert wurde angezeigt!")
        self.assertNotIn("Traceback", out)
        return r.returncode, out

    def assertParts(self, out, *wanted):
        for text in wanted:
            self.assertIn(text, out)

    def test_all_ok(self):
        code, out = self.check()
        self.assertEqual(code, 0, out)
        self.assertParts(out, "Alle 4 Werte gesetzt.", "Anmeldung bei Google: OK",
                         "Recht Hochladen (youtube.upload): ja", "Recht Lesen (youtube.readonly): ja",
                         "Recht Statistik (yt-analytics.readonly): ja", "Verbunden mit Kanal: „Rryum“",
                         "Statistik/Zuschauerbindung (YouTube Analytics API): OK",
                         "Trends (GOOGLE_API_KEY, YouTube Data API v3): OK", "ERGEBNIS: alles OK",
                         "Kein Wert wurde angezeigt.")
        self.assertNotIn("FEHLER", out)
        self.assertNotIn("Hinweis", out)
        # genau eine Kanal-Abfrage (1 Einheit), eine Statistik-Abfrage, eine Trends-Abfrage (1 Einheit)
        paths = [p.split("?")[0] for _, p in fake_google.LOG]
        self.assertEqual(sorted(paths), ["/token", "/v2/reports", "/youtube/v3/channels", "/youtube/v3/videos"])

    def test_all_values_missing(self):
        code, out = self.check(values={})
        self.assertEqual(code, 1)
        self.assertParts(out, "GOOGLE_API_KEY: FEHLT", "YT_REFRESH_TOKEN: FEHLT",
                         "keiner der 4 Werte", "„Save changes“", "NEUE Sitzung",
                         "ERGEBNIS: nicht in Ordnung (A) – zu wiederholen in studio/GOOGLE-VERBINDEN.md: Teil 5.")
        self.assertEqual(fake_google.LOG, [])  # kein Netzwerk ohne Werte

    def test_two_values_missing(self):
        values = {k: v for k, v in GOOD.items() if k not in ("GOOGLE_API_KEY", "YT_REFRESH_TOKEN")}
        code, out = self.check(values=values)
        self.assertEqual(code, 1)
        self.assertParts(out, "FEHLER Werte: GOOGLE_API_KEY fehlt", "Teil 2 (API-Schlüssel)",
                         "FEHLER Werte: YT_REFRESH_TOKEN fehlt", "Teil 4 (Refresh token holen)",
                         "übersprungen – erst die fehlenden Werte aus A eintragen.",
                         "Trends (GOOGLE_API_KEY): FEHLT – siehe A.", "Teil 2, Teil 4, Teil 5")
        self.assertEqual(fake_google.LOG, [])

    def test_client_missing(self):
        values = {k: v for k, v in GOOD.items() if k != "YT_CLIENT_SECRET"}
        code, out = self.check(values=values)
        self.assertEqual(code, 1)
        self.assertParts(out, "FEHLER Werte: YT_CLIENT_SECRET fehlt.", "Teil 3, Schritte 10–12")

    def test_invalid_grant_is_reported_once(self):
        code, out = self.check("invalid_grant")
        self.assertEqual(code, 1)
        self.assertParts(out, "FEHLER Anmeldung: Anmeldung abgelehnt (invalid_grant)", "Teil 3, Schritt 9",
                         "„In production“", "nur YT_REFRESH_TOKEN ersetzen",
                         "Trends (GOOGLE_API_KEY, YouTube Data API v3): OK",
                         "Teil 3, Teil 4, Teil 5")
        self.assertEqual(out.count("FEHLER"), 1)  # Statistik wird übersprungen, nicht doppelt gemeldet
        self.assertIn("== C: Statistik und Zuschauerbindung (YouTube Analytics API, 1 Abfrage) ==\n"
                      "übersprungen", out)

    def test_invalid_client(self):
        code, out = self.check("invalid_client")
        self.assertEqual(code, 1)
        self.assertParts(out, "Anmeldung abgelehnt (invalid_client)", "Client ID und Client secret in Teil 5 neu")

    def test_access_token_instead_of_refresh_token(self):
        code, out = self.check(values=dict(GOOD, YT_REFRESH_TOKEN=PASTED_ACCESS_TOKEN))
        self.assertEqual(code, 1)
        self.assertParts(out, "YT_REFRESH_TOKEN: gesetzt – Hinweis: sieht aus wie der Access token",
                         "invalid_grant")

    def test_swapped_and_quoted_values(self):
        values = dict(GOOD, YT_CLIENT_ID=GOOD["YT_CLIENT_SECRET"], YT_CLIENT_SECRET=GOOD["YT_CLIENT_ID"])
        code, out = self.check("invalid_client", values)
        self.assertParts(out, "YT_CLIENT_ID: gesetzt – Hinweis: sieht nicht wie eine Client ID aus",
                         "sieht aus wie das Client secret – vertauscht?",
                         "YT_CLIENT_SECRET: gesetzt – Hinweis: sieht aus wie die Client ID – vertauscht?")
        values = dict(GOOD, YT_CLIENT_ID='"' + GOOD["YT_CLIENT_ID"], GOOGLE_API_KEY="GOOGLE_API_KEY=x" + "y" * 10)
        code, out = self.check("ok", values)
        self.assertParts(out, "YT_CLIENT_ID: gesetzt – Hinweis: enthält ein Anführungszeichen",
                         "GOOGLE_API_KEY: gesetzt – Hinweis: der Name steht doppelt drin")

    def test_upload_right_missing(self):
        code, out = self.check("no_upload")
        self.assertEqual(code, 1)
        self.assertParts(out, "Recht Hochladen (youtube.upload): NEIN",
                         "FEHLER Rechte: Hochladen ist mit diesem Zugang nicht erlaubt.",
                         "Teil 4 ab Schritt 3", "alle 3 Adressen", "Statistik/Zuschauerbindung (YouTube Analytics "
                         "API): OK")

    def test_no_channel(self):
        code, out = self.check("no_channel")
        self.assertEqual(code, 1)
        self.assertParts(out, "keinen YouTube-Kanal", "Rryum wählen")

    def test_wrong_channel(self):
        code, out = self.check(kanal="Anderer Kanal")
        self.assertEqual(code, 1)
        self.assertParts(out, "Verbunden mit Kanal: „Anderer Kanal“", "erwartet war „Rryum“", "Schritt 4 Rryum wählen")
        code, out = self.check("ok", None, "--kanal", "anderer kanal", kanal="Anderer Kanal")
        self.assertEqual(code, 0, out)

    def test_data_api_off(self):
        code, out = self.check("data_api_off")
        self.assertEqual(code, 1)
        self.assertParts(out, "accessNotConfigured", "Teil 1, Schritt 4 (YouTube Data API v3 einschalten")

    def test_analytics_api_off(self):
        code, out = self.check("analytics_off")
        self.assertEqual(code, 1)
        self.assertParts(out, "FEHLER Statistik/Zuschauerbindung",
                         "„YouTube Analytics API“ ist im Google-Cloud-Projekt nicht aktiviert", "Teil 1, Schritt 5",
                         "Verbunden mit Kanal: „Rryum“")
        self.assertEqual(out.count("FEHLER"), 1)

    def test_analytics_right_missing(self):
        code, out = self.check("analytics_scope")
        self.assertEqual(code, 1)
        self.assertParts(out, "Recht Statistik (yt-analytics.readonly): nein – entscheidend ist der Test in C",
                         "Dem Zugang fehlt das Recht für Statistiken", "Teil 4 ab Schritt 3")

    def test_key_blocked(self):
        code, out = self.check("key_blocked")
        self.assertEqual(code, 1)
        self.assertParts(out, "FEHLER Trends (GOOGLE_API_KEY)", "API_KEY_SERVICE_BLOCKED", "Teil 2, Schritt 5")

    def test_wrong_key(self):
        code, out = self.check(values=dict(GOOD, GOOGLE_API_KEY=WRONG_KEY))
        self.assertEqual(code, 1)
        self.assertParts(out, "API_KEY_INVALID", "den Schlüssel noch einmal anzeigen lassen", "Teil 2, Teil 5")

    def test_quota(self):
        code, out = self.check("quota")
        self.assertEqual(code, 1)
        self.assertParts(out, "quotaExceeded", "Google-Tageslimit", "kein Teil zu wiederholen")

    def test_offline(self):
        code, out = self.check("ok", None, "--ohne-netz")
        self.assertEqual(code, 0, out)
        self.assertIn("Alle 4 Werte gesetzt.", out)
        self.assertNotIn("== B", out)
        self.assertEqual(fake_google.LOG, [])

    def test_help_is_german(self):
        r = subprocess.run([sys.executable, "-B", str(STUDIO / "google_check.py"), "--help"],
                           capture_output=True, text=True, env=environment({}))
        self.assertEqual(r.returncode, 0)
        self.assertIn("Aufruf:", r.stdout)
        self.assertIn("--ohne-netz", r.stdout)


class InProcessTest(unittest.TestCase):
    def test_redact_hides_every_value(self):
        with mock.patch.dict(os.environ, GOOD), mock.patch.dict(yt_auth._cache, token="ya29.zwischen"):
            text = google_check.redact(f"Google sagt: {GOOD['YT_CLIENT_SECRET']} und ya29.zwischen")
        self.assertEqual(text, "Google sagt: *** und ***")

    def test_voice_note_only_when_tts_would_switch(self):
        for engine, wanted in (("google", True), ("piper", False)):
            out = io.StringIO()
            with mock.patch.object(tts, "choose_engine", return_value=engine), contextlib.redirect_stdout(out):
                google_check.voice_note()
            self.assertEqual("HINWEIS FÜR CLAUDE" in out.getvalue(), wanted)

    def test_yt_auth_analytics_endpoint_only_local(self):
        with mock.patch.dict(os.environ, {"YT_ANALYTICS_BASE": "https://example.com/v2"}):
            with self.assertRaises(yt_auth.ConfigError):
                yt_auth.analytics_base()
        with mock.patch.dict(os.environ, {"YT_ANALYTICS_BASE": ""}):
            self.assertEqual(yt_auth.analytics_base(), "https://youtubeanalytics.googleapis.com/v2")

    def test_yt_auth_help_points_to_new_guide(self):
        self.assertIn("studio/GOOGLE-VERBINDEN.md", yt_auth.SETUP_HELP)
        self.assertIn(yt_auth.SCOPE_ANALYTICS, yt_auth.SETUP_HELP)
        self.assertNotIn("SETUP.md, Abschnitt", yt_auth.SETUP_HELP)
        self.assertNotIn("Audit", yt_auth.SETUP_HELP)
        for text in (yt_auth._SCOPES, yt_auth._API_OFF, yt_auth._NO_CHANNEL):
            self.assertIn("GOOGLE-VERBINDEN.md, Teil", text)


if __name__ == "__main__":
    unittest.main(verbosity=2)
