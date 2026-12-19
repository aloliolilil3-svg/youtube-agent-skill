-- ReplicatedStorage.Baukasten.Drehbuch (ModuleScript) – Baukasten 1.0
-- Prüft und sortiert ein Drehbuch (ReplicatedStorage.Drehbuecher.NNN).
-- Benutzt von Regie (Server), Kamera (Client) und Werkzeug (Bearbeiten-Modus).
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local Drehbuch = {}

Drehbuch.NACHLAUF = 1.0 -- Sekunden Standbild nach dem letzten Schritt, dann Endklappe
Drehbuch.ENDKLAPPE = 1.5 -- Sekunden Magenta am Ende, danach schwarzes Bild „FERTIG“
Drehbuch.MIN_EINSTELLUNG = 1.2 -- kürzeste Einstellung in Sekunden

-- Aktionen: seite = wer sie ausführt (client = Kamera/Effekte im Bild, server = Regie für Figuren),
-- pflicht = Pflichtfelder, felder = erlaubte Felder -> Typ. Das Feld "notiz" ist überall erlaubt.
-- Typen: string, number, boolean, farbe ({r, g, b} 0–255 oder Color3), liste (Liste von Texten),
-- vektor ({x, y, z} oder Vector3), anim (Name, Asset-ID oder Instanz), tabelle.
local AKTIONEN: { [string]: any } = {
	-- Bild (Client)
	kamera = { seite = "client", pflicht = { "ziel" }, felder = {
		ziel = "string", dauer = "number", stil = "string", richtung = "string", fov = "number",
		schieben = "number", blick = "string", blickhoehe = "number", folge = "string" } },
	blende = { seite = "client", pflicht = {}, felder = { nach = "number", dauer = "number" } },
	wackeln = { seite = "client", pflicht = {}, felder = { staerke = "number", dauer = "number" } },
	bewege = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", punkt = "string", versatz = "vektor", drehung = "vektor", dauer = "number",
		stil = "string", richtung = "string" } },
	zeige = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string" } },
	verstecke = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string" } },
	pop = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", an = "boolean", dauer = "number" } },
	blinken = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", dauer = "number", takt = "number", an = "boolean" } },
	text = { seite = "client", pflicht = { "objekt", "text" }, felder = { objekt = "string", text = "string", farbe = "farbe" } },
	zaehle = { seite = "client", pflicht = { "objekt", "von", "bis" }, felder = {
		objekt = "string", von = "number", bis = "number", dauer = "number", format = "string", farbe = "farbe" } },
	leuchten = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", an = "boolean", farbe = "farbe", dichte = "number", dauer = "number",
		puls = "number", mitlicht = "boolean" } },
	licht = { seite = "client", pflicht = { "objekt" }, felder = {
		objekt = "string", an = "boolean", helligkeit = "number", farbe = "farbe", dauer = "number" } },
	flackern = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", dauer = "number", an = "boolean" } },
	tween = { seite = "client", pflicht = { "objekt", "werte" }, felder = {
		objekt = "string", werte = "tabelle", dauer = "number", stil = "string", richtung = "string", alle = "boolean" } },
	partikel = { seite = "client", pflicht = { "objekt" }, felder = { objekt = "string", an = "boolean", stoss = "number" } },
	lichtstimmung = { seite = "client", pflicht = {}, felder = { name = "string", werte = "tabelle", dauer = "number" } },
	-- Figuren (Server)
	setze = { seite = "server", pflicht = { "figur", "punkt" }, felder = { figur = "string", punkt = "string" } },
	gehe = { seite = "server", pflicht = { "figur" }, felder = {
		figur = "string", punkt = "string", punkte = "liste", tempo = "number", art = "string",
		anim = "anim", animtempo = "number", ausrichten = "boolean", mischen = "boolean" } },
	animation = { seite = "server", pflicht = { "figur", "anim" }, felder = {
		figur = "string", anim = "anim", schleife = "boolean", halten = "boolean", tempo = "number",
		dauer = "number", ueberblend = "number", mischen = "boolean" } },
	stopp = { seite = "server", pflicht = { "figur" }, felder = { figur = "string", anim = "anim", ueberblend = "number" } },
	schaue = { seite = "server", pflicht = { "figur", "ziel" }, felder = { figur = "string", ziel = "string", dauer = "number" } },
}
Drehbuch.AKTIONEN = AKTIONEN

local function typOk(wert: any, typ: string): boolean
	if typ == "farbe" then
		return Hilfen.farbe(wert, nil) ~= nil
	elseif typ == "anim" then
		return type(wert) == "string" or type(wert) == "number" or typeof(wert) == "Instance"
	elseif typ == "liste" then
		if type(wert) ~= "table" or #wert == 0 then
			return false
		end
		for _, x in ipairs(wert) do
			if type(x) ~= "string" then
				return false
			end
		end
		return true
	elseif typ == "vektor" then
		return typeof(wert) == "Vector3"
			or (type(wert) == "table" and type(wert[1]) == "number" and type(wert[2]) == "number" and type(wert[3]) == "number")
	elseif typ == "tabelle" then
		return type(wert) == "table"
	end
	return type(wert) == typ
end

-- Drehbuch prüfen.
--   db    = Tabelle aus dem Drehbuch-Modul
--   szene = Workspace.Szenen.NNN (optional: dann wird auch geprüft, ob Marker, Figuren, Objekte da sind)
--   seite = "server" / "client" / nil (nil = alles prüfen)
-- Rückgabe: plan = { ok, fehler = {…}, hinweise = {…}, schritte = {…}, vorher = {…},
--   animationen = {…}, kameras = Anzahl kamera-Schritte, einstellungen = Anzahl Schnitte, laenge, ende }
--   schritte/vorher: Einträge { t, nr, s = Schritt, seite, bis (nur kamera) }, nach t sortiert.
--   ende = Zeitpunkt der Endklappe in Sekunden nach der Startklappe.
function Drehbuch.pruefen(db: any, szene: Instance?, seite: string?)
	local fehler: { string } = {}
	local hinweise: { string } = {}
	local plan = {
		ok = false, fehler = fehler, hinweise = hinweise, schritte = {}, vorher = {}, animationen = {},
		kameras = 0, einstellungen = 0, laenge = 0, ende = 0,
	}
	local function F(text: string)
		table.insert(fehler, text)
	end
	local function H(text: string)
		table.insert(hinweise, text)
	end

	if type(db) ~= "table" then
		F("Das Drehbuch-Modul gibt keine Tabelle zurück.")
		return plan
	end
	if type(db.laenge) ~= "number" or db.laenge <= 0 then
		F("laenge fehlt: Sekunden nach der Startklappe (Wert „Länge“ aus dem Szenenplan).")
	else
		plan.laenge = db.laenge
	end
	if szene and db.szene ~= nil and Hilfen.nummer(db.szene) ~= szene.Name then
		H("szene = " .. tostring(db.szene) .. " passt nicht zum Ordner " .. szene.Name .. ".")
	end
	if db.licht ~= nil and Licht.VOREINSTELLUNGEN[db.licht] == nil then
		F("licht = " .. tostring(db.licht) .. " gibt es nicht (Neutral, Tag, Abend, Nacht, Innen, Trueb).")
	end
	-- Licht-Werte: gibt es die Eigenschaften, passen die Typen, keine Magenta-Töne
	local function pruefeLichtwerte(werte: any, wo: string)
		for _, text in Licht.pruefe(werte) do
			F(wo .. ": " .. text)
		end
		local magenta = false
		local function farben(t: { [any]: any })
			for _, v in t do
				local c = if typeof(v) == "Color3" or (type(v) == "table" and #v == 3) then Hilfen.farbe(v, nil) else nil
				if c and Hilfen.magenta(c) then
					magenta = true
				elseif type(v) == "table" and #v == 0 then
					farben(v)
				end
			end
		end
		if type(werte) == "table" then
			farben(werte)
		end
		if magenta then
			H(wo .. ": eine Farbe ist magenta-/pinkähnlich – das färbt das ganze Bild (Klappen-Erkennung).")
		end
	end
	if db.lichtwerte ~= nil and type(db.lichtwerte) ~= "table" then
		F("lichtwerte muss eine Tabelle sein, z. B. { ClockTime = 18 }.")
	elseif db.lichtwerte ~= nil then
		pruefeLichtwerte(db.lichtwerte, "lichtwerte")
	end
	if type(db.schritte) ~= "table" or #db.schritte == 0 then
		F("schritte fehlt oder ist leer.")
	end
	if db.vorher ~= nil and type(db.vorher) ~= "table" then
		F("vorher muss eine Liste sein.")
	end

	local animSet: { [any]: boolean } = {}
	if db.ruhe ~= false then
		animSet["Stehen"] = true
	end

	local function gibtFigurOderPunkt(name: any): boolean
		return Hilfen.figur(szene, name) ~= nil or (type(name) == "string" and Hilfen.marker(szene, name) ~= nil)
	end

	local function pruefeSchritt(s: any, wo: string, mitZeit: boolean): any
		if type(s) ~= "table" then
			F(wo .. " ist keine Tabelle.")
			return nil
		end
		local def = AKTIONEN[s.was]
		if def == nil then
			F(wo .. ": unbekannte Aktion was = " .. tostring(s.was) .. ".")
			return nil
		end
		wo = wo .. " (" .. s.was .. ")"
		if mitZeit then
			if type(s.t) ~= "number" or s.t < 0 then
				F(wo .. ": t fehlt oder ist kleiner als 0.")
				return nil
			end
			wo = string.format("%s bei t = %.2f", wo, s.t)
		end
		for _, feld in def.pflicht do
			if s[feld] == nil then
				F(wo .. ": Pflichtfeld „" .. feld .. "“ fehlt.")
			end
		end
		for feld, wert in s do
			if feld == "was" or feld == "t" or feld == "notiz" then
				continue
			end
			local typ = def.felder[feld]
			if typ == nil then
				H(wo .. ": unbekanntes Feld „" .. tostring(feld) .. "“ wird ignoriert (Tippfehler?).")
			elseif not typOk(wert, typ) then
				F(wo .. ": Feld „" .. tostring(feld) .. "“ hat den falschen Typ (erwartet: " .. typ .. ").")
			end
		end
		local farben = { s.farbe }
		if type(s.werte) == "table" then
			for k, w in s.werte do
				if type(k) == "string" and string.find(k, "Color") then
					table.insert(farben, w)
				end
			end
		end
		for _, f in farben do
			local c = if typeof(f) == "Color3" or (type(f) == "table" and #f == 3) then Hilfen.farbe(f, nil) else nil
			if c and Hilfen.magenta(c) then
				H(wo .. ": eine Farbe ist magenta-/pinkähnlich – bitte eine andere (Klappen-Erkennung).")
				break
			end
		end
		for _, feld in { "punkt", "punkte" } do
			local namen = if type(s[feld]) == "table" then s[feld] else { s[feld] }
			for _, n in namen do
				if type(n) == "string" and string.sub(n, 1, 2) ~= "P_" then
					F(wo .. ": Punkte heißen P_…, nicht „" .. n .. "“.")
				end
			end
		end
		if s.was == "kamera" and type(s.ziel) == "string" and not string.match(s.ziel, "^K%d%d$") then
			F(wo .. ": Kamera-Marker heißen K01, K02 …, nicht „" .. s.ziel .. "“.")
		end
		if s.was == "gehe" and s.punkt == nil and s.punkte == nil then
			F(wo .. ": punkt oder punkte fehlt.")
		end
		if s.was == "bewege" and s.punkt == nil and s.versatz == nil and s.drehung == nil then
			F(wo .. ": punkt, versatz oder drehung fehlt.")
		end
		if s.was == "tween" and type(s.werte) == "table" and next(s.werte) == nil then
			F(wo .. ": werte ist leer.")
		end
		if s.was == "lichtstimmung" then
			if s.name == nil and s.werte == nil then
				F(wo .. ": name (Voreinstellung) oder werte fehlt.")
			elseif s.name ~= nil and Licht.VOREINSTELLUNGEN[s.name] == nil then
				F(wo .. ": Licht-Voreinstellung „" .. tostring(s.name) .. "“ gibt es nicht.")
			end
			if type(s.werte) == "table" then
				pruefeLichtwerte(s.werte, wo)
			end
		end
		if s.anim ~= nil then
			animSet[s.anim] = true
		elseif s.was == "gehe" then
			animSet["Gehen"] = true
		end
		-- Gibt es alles, worauf der Schritt verweist? (nur mit Szene und für die passende Seite)
		if szene ~= nil and (seite == nil or seite == def.seite) then
			if s.was == "kamera" and type(s.ziel) == "string" and Hilfen.marker(szene, s.ziel) == nil then
				F(wo .. ": Kamera-Marker " .. s.ziel .. " fehlt im Ordner Kameras.")
			end
			for _, feld in { "blick", "folge" } do
				if s[feld] ~= nil and not gibtFigurOderPunkt(s[feld]) then
					F(wo .. ": " .. feld .. " = " .. tostring(s[feld]) .. " ist weder Figur noch Punkt.")
				end
			end
			if s.was == "schaue" and s.ziel ~= nil and not gibtFigurOderPunkt(s.ziel) then
				F(wo .. ": ziel = " .. tostring(s.ziel) .. " ist weder Figur noch Punkt.")
			end
			if type(s.figur) == "string" and Hilfen.figur(szene, s.figur) == nil then
				F(wo .. ": Figur " .. s.figur .. " fehlt im Ordner Figuren.")
			end
			for _, feld in { "punkt", "punkte" } do
				local namen = if type(s[feld]) == "table" then s[feld] else { s[feld] }
				for _, n in namen do
					if type(n) == "string" and Hilfen.marker(szene, n) == nil then
						F(wo .. ": Punkt " .. n .. " fehlt im Ordner Punkte.")
					end
				end
			end
			if type(s.objekt) == "string" then
				local obj = Hilfen.finde(szene, s.objekt)
				if obj == nil then
					F(wo .. ": Objekt " .. s.objekt .. " nicht gefunden (Pfad ab dem Szenen-Ordner, z. B. Set.Tuer).")
				elseif s.was == "bewege" and obj:FindFirstChildOfClass("Humanoid") then
					F(wo .. ": bewege ist für Requisiten – Figuren mit setze, gehe oder schaue bewegen.")
				elseif (s.was == "text" or s.was == "zaehle") and Hilfen.textObjekt(obj) == nil then
					F(wo .. ": in " .. s.objekt .. " gibt es kein TextLabel.")
				elseif s.was == "pop" and not (obj:IsA("LayerCollector") or obj:IsA("GuiObject")) then
					F(wo .. ": pop geht nur mit BillboardGui, SurfaceGui oder Frame/TextLabel – " .. s.objekt .. " ist " .. obj.ClassName .. ".")
				elseif s.was == "tween" and s.alle ~= true and type(s.werte) == "table" then
					for eig in s.werte do
						local lesbar = pcall(function()
							return (obj :: any)[eig]
						end)
						if not lesbar then
							F(wo .. ": " .. obj.ClassName .. " " .. s.objekt .. " hat keine Eigenschaft „" .. tostring(eig) .. "“.")
						end
					end
				end
			end
			if s.anim ~= nil then
				local a, grund = Hilfen.animation(s.anim)
				if a == nil then
					F(wo .. ": " .. tostring(grund) .. ".")
				end
			end
		end
		return def
	end

	if type(db.schritte) == "table" then
		for i, s in ipairs(db.schritte) do
			local def = pruefeSchritt(s, "schritte[" .. i .. "]", true)
			if def then
				table.insert(plan.schritte, { t = s.t, nr = i, s = s, seite = def.seite })
			end
		end
	end
	table.sort(plan.schritte, function(a, b)
		if a.t ~= b.t then
			return a.t < b.t
		end
		return a.nr < b.nr
	end)
	if type(db.vorher) == "table" then
		for i, s in ipairs(db.vorher) do
			local def = pruefeSchritt(s, "vorher[" .. i .. "]", false)
			if def and (s.was == "kamera" or s.was == "wackeln") then
				F("vorher[" .. i .. "]: " .. s.was .. " gehört in schritte (erste Kamera bei t = 0).")
			elseif def then
				table.insert(plan.vorher, { t = 0, nr = i, s = s, seite = def.seite })
			end
		end
	end

	-- Ende: letzter Schritt (inklusive seiner dauer) + Nachlauf, frühestens bei laenge
	local letztes = 0
	for _, e in plan.schritte do
		letztes = math.max(letztes, e.t + (tonumber(e.s.dauer) or 0))
		if plan.laenge > 0 and e.t > plan.laenge then
			H(string.format("Schritt %s bei t = %.2f liegt nach laenge = %.2f.", e.s.was, e.t, plan.laenge))
		end
	end
	plan.ende = math.max(plan.laenge, letztes + Drehbuch.NACHLAUF)
	if plan.laenge > 0 and plan.ende > plan.laenge + 0.01 then
		H(string.format(
			"Der letzte Schritt endet bei %.2f s – mit %.1f s Standbild kommt die Endklappe erst bei %.2f s statt bei laenge = %.2f s.",
			letztes, Drehbuch.NACHLAUF, plan.ende, plan.laenge))
	end

	-- Kamera-Regeln: erste Kamera bei t = 0; Einstellung = von einem Schnitt bis zum nächsten
	-- (kamera ohne dauer = Schnitt, mit dauer = Fahrt innerhalb der Einstellung): 8–16 Stück, je ≥ 1,2 s
	local kam = {}
	for _, e in plan.schritte do
		if e.s.was == "kamera" then
			table.insert(kam, e)
		end
	end
	plan.kameras = #kam
	if #kam == 0 or kam[1].t > 0.05 then
		F("Der erste kamera-Schritt muss bei t = 0 stehen (erstes Bild direkt nach der Startklappe).")
	end
	local schnitte = {}
	for i, e in kam do
		local naechste = kam[i + 1]
		e.bis = if naechste then naechste.t else plan.ende
		if i == 1 or (tonumber(e.s.dauer) or 0) <= 0 then
			table.insert(schnitte, e)
		end
	end
	plan.einstellungen = #schnitte
	if #kam > 0 and (#schnitte < 8 or #schnitte > 16) then
		H(#schnitte .. " Einstellungen (Schnitte) – empfohlen sind 8 bis 16.")
	end
	for i, e in schnitte do
		local naechste = schnitte[i + 1]
		local bis = if naechste then naechste.t else plan.ende
		if bis - e.t < Drehbuch.MIN_EINSTELLUNG - 1e-6 then
			H(string.format("Einstellung %s ab %.2f s ist nur %.2f s lang bis zum nächsten Schnitt (mindestens %.1f s).",
				tostring(e.s.ziel), e.t, bis - e.t, Drehbuch.MIN_EINSTELLUNG))
		end
	end

	for a in animSet do
		table.insert(plan.animationen, a)
	end
	plan.ok = #fehler == 0
	return plan
end

-- Phase des Bildes bei Zeit t (Sekunden nach der Startklappe):
-- "start" = Startklappe, "szene", "endklappe", "fertig". test = true: nie Endklappe/FERTIG.
function Drehbuch.phase(t: number, ende: number, test: boolean?): string
	if t < 0 then
		return "start"
	elseif test or t < ende then
		return "szene"
	elseif t < ende + Drehbuch.ENDKLAPPE then
		return "endklappe"
	end
	return "fertig"
end

return Drehbuch
