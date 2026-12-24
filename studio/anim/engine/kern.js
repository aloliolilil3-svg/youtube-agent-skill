// Lädt alle Kern-Module (sie registrieren beim Import Aktionen, Ausdrücke, Kamera-Presets,
// Lichtstimmungen, Übergänge, den Körper „mensch“, Frisuren, Accessoires und Motive).
// Erweiterungen (orte/, requisiten/, effekte/, figuren-extra/, aktionen/) lädt render.cjs dazu.
import './animationen.js';
import './zustaende.js';
import './gesicht.js';
import './figuren.js';
import './kamera.js';
import './welt.js';

/** Ordner mit Erweiterungen (jede .js-Datei darin wird beim Start geladen, alphabetisch). */
export const ERWEITERUNGS_ORDNER = ['orte', 'requisiten', 'effekte', 'figuren-extra', 'aktionen'];
