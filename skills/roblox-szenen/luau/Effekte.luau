-- ReplicatedStorage.Baukasten.Effekte (ModuleScript) – Baukasten 1.0
-- Bild-Effekte für das LocalScript Kamera (laufen beim Spieler, also genau im aufgenommenen Bild):
-- bewege, zeige, verstecke, pop, blinken, text, zaehle, leuchten, licht, flackern, tween, partikel,
-- lichtstimmung (und setze als Spiegel der Regie). Alles rechnet mit der Szenenzeit t – im Testmodus
-- hält es mit der Uhr an.
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local Effekte = {}

-- Ein laufender Effekt: bekommt die Szenenzeit, gibt true zurück, wenn er fertig ist
type Laeufer = (t: number) -> boolean

-- Wert für eine Eigenschaft passend zum aktuellen Typ umwandeln ({r, g, b} -> Color3 usw.)
local function umwandeln(wert: any, aktuell: any): any
	local typ = typeof(aktuell)
	if typeof(wert) == typ then
		return wert
	elseif typ == "Color3" then
		return Hilfen.farbe(wert, nil)
	elseif type(wert) == "table" and type(wert[1]) == "number" then
		if typ == "Vector3" and type(wert[3]) == "number" then
			return Vector3.new(wert[1], wert[2], wert[3])
		elseif typ == "Vector2" then
			return Vector2.new(wert[1], wert[2] or 0)
		elseif typ == "UDim2" then
			return if #wert >= 4 then UDim2.new(wert[1], wert[2], wert[3], wert[4]) else UDim2.fromScale(wert[1], wert[2] or 0)
		end
	elseif typ == "EnumItem" and type(wert) == "string" then
		local ok, item = pcall(function()
			return (aktuell.EnumType :: any)[wert]
		end)
		return if ok then item else nil
	end
	return nil
end

-- Zwischenwert: Zahlen, Farben, Vektoren, UDim2 und CFrames gleiten; alles andere springt am Ende
local function mische(von: any, nach: any, w: number, a: number): any
	local typ = typeof(von)
	if typ == "number" then
		return von + (nach - von) * w
	elseif typ == "Color3" or typ == "Vector3" or typ == "Vector2" or typ == "UDim2" or typ == "CFrame" then
		return von:Lerp(nach, w)
	end
	return if a >= 1 then nach else von
end

local function anteil(t: number, t0: number, dauer: number): number
	if dauer <= 0 then
		return 1
	end
	return math.clamp((t - t0) / dauer, 0, 1)
end

local function lichtTeile(o: Instance): ({ Light }, { BasePart })
	local lichter: { Light } = {}
	local neon: { BasePart } = {}
	local liste = o:GetDescendants()
	table.insert(liste, o)
	for _, d in liste do
		if d:IsA("Light") then
			table.insert(lichter, d)
		elseif d:IsA("BasePart") and (d.Material == Enum.Material.Neon or d:GetAttribute("Regie_Neon") == true) then
			table.insert(neon, d)
		end
	end
	return lichter, neon
end

local function schalte(lichter: { Light }, neon: { BasePart }, an: boolean)
	for _, l in lichter do
		l.Enabled = an
	end
	for _, p in neon do -- Leuchtflächen gehen mit aus und an
		p:SetAttribute("Regie_Neon", true)
		p.Material = if an then Enum.Material.Neon else Enum.Material.SmoothPlastic
	end
end

local MUSTER = { 0.07, 0.12, 0.05, 0.2, 0.06, 0.1, 0.04, 0.16, 0.09 } -- Flacker-Rhythmus (Sekunden)

-- Neue Effekt-Steuerung für eine Szene (Workspace.Szenen.NNN)
function Effekte.neu(szene: Instance)
	local fx = {}
	local objekte: { [string]: Instance } = {}
	local herkunft: { [Instance]: Instance? } = {}
	local laufend: { { kanal: string, f: Laeufer } } = {}
	local aktuell: { [string]: Laeufer } = {}
	local grund: { [Instance]: { [string]: number } } = {} -- Ausgangswerte für tween mit alle
	local lager = ReplicatedStorage:FindFirstChild("Regie_Versteckt")
	if lager == nil then
		lager = Instance.new("Folder")
		lager.Name = "Regie_Versteckt"
		lager.Parent = ReplicatedStorage
	end
	local versteck = lager :: Instance

	local function objekt(pfad: any): Instance?
		if type(pfad) ~= "string" then
			return nil
		end
		local o = objekte[pfad]
		if o == nil then
			o = Hilfen.finde(szene, pfad)
			if o then
				objekte[pfad] = o
			else
				warn("[Effekte] Objekt nicht gefunden: " .. pfad)
			end
		end
		return o
	end

	-- Pfade vorab auflösen (bevor etwas versteckt wird)
	function fx.merken(pfad: any)
		objekt(pfad)
	end

	local function sichtbar(o: Instance, an: boolean)
		if an then
			local h = herkunft[o]
			if h and o.Parent == versteck then
				o.Parent = h
			end
		elseif o.Parent ~= versteck then
			herkunft[o] = o.Parent
			o.Parent = versteck
		end
	end

	-- Effekt starten. Ein neuer Effekt auf demselben Kanal (z. B. gleiches Objekt) löst den alten ab.
	-- Er wirkt sofort mit seiner Startzeit t0 – so sieht ein zweiter Effekt im selben Bild schon das
	-- Ergebnis des ersten (z. B. erst hinspringen, dann gleiten). sofort = true (Schritte in "vorher"):
	-- gleich den Endzustand setzen.
	local function starte(kanal: string, f: Laeufer, sofort: boolean, t0: number)
		aktuell[kanal] = nil
		if f(if sofort then math.huge else t0) then
			return -- schon fertig (dauer 0 oder vorher)
		end
		aktuell[kanal] = f
		table.insert(laufend, { kanal = kanal, f = f })
	end

	local A: { [string]: (s: any, t0: number, sofort: boolean) -> () } = {}

	A.zeige = function(s)
		local o = objekt(s.objekt)
		if o then
			aktuell["sicht:" .. s.objekt] = nil -- ein laufendes blinken endet
			sichtbar(o, true)
		end
	end

	A.verstecke = function(s)
		local o = objekt(s.objekt)
		if o then
			aktuell["sicht:" .. s.objekt] = nil
			sichtbar(o, false)
		end
	end

	-- Requisite bewegen: zu einem Punkt, um einen versatz {x, y, z} und/oder mit drehung {x, y, z} (Grad)
	A.bewege = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil or not (o:IsA("BasePart") or o:IsA("Model")) then
			return
		end
		local von = if o:IsA("BasePart") then o.CFrame else (o :: Model):GetPivot()
		local ziel = von
		if s.punkt then
			local p = Hilfen.marker(szene, s.punkt)
			if p == nil then
				return
			end
			ziel = p.CFrame
		end
		if s.versatz then
			local v = s.versatz
			ziel += if typeof(v) == "Vector3" then v else Vector3.new(v[1], v[2], v[3])
		end
		if s.drehung then
			local d = s.drehung
			local w = if typeof(d) == "Vector3" then d else Vector3.new(d[1], d[2], d[3])
			ziel *= CFrame.Angles(math.rad(w.X), math.rad(w.Y), math.rad(w.Z))
		end
		local dauer = s.dauer or 1
		local stil, richtung = Hilfen.easing(s.stil, s.richtung)
		starte("bewege:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			local cf = von:Lerp(ziel, TweenService:GetValue(a, stil, richtung))
			if o:IsA("BasePart") then
				o.CFrame = cf
			else
				(o :: Model):PivotTo(cf)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- GUI (BillboardGui/SurfaceGui/Frame) mit kleinem Hüpfer ein- oder ausblenden
	A.pop = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local an = s.an ~= false
		local ziel: GuiObject? = if o:IsA("GuiObject") then o else o:FindFirstChildWhichIsA("GuiObject")
		local skala: UIScale? = nil
		if ziel then
			local alt = ziel:FindFirstChild("Regie_Pop")
			if alt and alt:IsA("UIScale") then
				skala = alt
			else
				local neu = Instance.new("UIScale")
				neu.Name = "Regie_Pop"
				neu.Parent = ziel
				skala = neu
			end
		end
		local function schalten(wert: boolean)
			if o:IsA("LayerCollector") then
				o.Enabled = wert
			elseif o:IsA("GuiObject") then
				o.Visible = wert
			end
		end
		if an then
			sichtbar(o, true)
			schalten(true)
		end
		local dauer = s.dauer or 0.2
		starte("pop:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			if skala then
				if an then -- 0 -> 1,15 -> 1
					skala.Scale = if a < 0.6
						then 1.15 * TweenService:GetValue(a / 0.6, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
						else 1.15 - 0.15 * TweenService:GetValue((a - 0.6) / 0.4, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut)
				else
					skala.Scale = 1 - TweenService:GetValue(a, Enum.EasingStyle.Quad, Enum.EasingDirection.In)
				end
			end
			if a >= 1 and not an then
				schalten(false)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- Objekt blinken lassen (an/aus im Takt), am Ende Zustand "an" (Standard: sichtbar)
	A.blinken = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local dauer = s.dauer or 1
		local takt = math.max(s.takt or 0.5, 0.06) -- Sekunden für einmal an + aus
		local ende = s.an ~= false
		starte("sicht:" .. s.objekt, function(t)
			local d = t - t0
			if d >= dauer then
				sichtbar(o, ende)
				return true
			end
			sichtbar(o, d % takt < takt / 2)
			return false
		end, sofort, t0)
	end

	A.text = function(s)
		local lbl = Hilfen.textObjekt(objekt(s.objekt))
		if lbl == nil then
			return
		end
		aktuell["text:" .. s.objekt] = nil -- ein laufendes zaehle endet
		lbl.Text = s.text
		local c = Hilfen.farbe(s.farbe, nil)
		if c then
			lbl.TextColor3 = c
		end
	end

	A.zaehle = function(s, t0, sofort)
		local lbl = Hilfen.textObjekt(objekt(s.objekt))
		if lbl == nil then
			return
		end
		local c = Hilfen.farbe(s.farbe, nil)
		if c then
			lbl.TextColor3 = c
		end
		local dauer = s.dauer or 1
		starte("text:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			lbl.Text = Hilfen.zahlText(s.von + (s.bis - s.von) * a, s.format)
			return a >= 1
		end, sofort, t0)
	end

	-- Umriss + Füllung (Highlight) ein-/ausblenden; puls = Sekunden je Pulsschlag (bis zum nächsten leuchten)
	A.leuchten = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local an = s.an ~= false
		local farbe = Hilfen.farbe(s.farbe, Color3.fromRGB(255, 214, 90)) :: Color3
		local h = o:FindFirstChild("Regie_Leuchten")
		if not (h and h:IsA("Highlight")) then
			if not an then
				return
			end
			local neu = Instance.new("Highlight")
			neu.Name = "Regie_Leuchten"
			neu.FillTransparency = 1
			neu.OutlineTransparency = 1
			neu.DepthMode = Enum.HighlightDepthMode.Occluded
			neu.Parent = o
			h = neu
		end
		local hl = h :: Highlight
		hl.FillColor = farbe
		hl.OutlineColor = farbe
		if an then
			hl.Enabled = true
		end
		local vonF, vonO = hl.FillTransparency, hl.OutlineTransparency
		local zielF = if an then 1 - math.clamp(s.dichte or 0.55, 0, 1) else 1
		local zielO = if an then 0 else 1
		local dauer = s.dauer or 0.3
		local puls = if an then s.puls else nil
		starte("leuchten:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			local f = vonF + (zielF - vonF) * a
			if puls and puls > 0 and a >= 1 and t < math.huge then
				local welle = 0.5 - 0.5 * math.cos((t - t0 - dauer) * 2 * math.pi / puls)
				f = zielF + (1 - zielF) * 0.8 * welle
			end
			hl.FillTransparency = f
			hl.OutlineTransparency = vonO + (zielO - vonO) * a
			if a >= 1 and not an then
				hl.Enabled = false
			end
			return a >= 1 and (puls == nil or t == math.huge)
		end, sofort, t0)
		local teil: BasePart? = if o:IsA("BasePart") then o -- Lampe in der Mitte (Figur: HumanoidRootPart)
			elseif o:IsA("Model") then Hilfen.wurzel(o) or o:FindFirstChildWhichIsA("BasePart", true)
			else o:FindFirstChildWhichIsA("BasePart", true)
		local l = teil and teil:FindFirstChild("Regie_Licht")
		if s.mitlicht and an and teil then
			local pl = if l and l:IsA("PointLight") then l else Instance.new("PointLight")
			pl.Name = "Regie_Licht"
			pl.Color = farbe
			pl.Range = 10
			pl.Brightness = 2
			pl.Shadows = false
			pl.Enabled = true
			pl.Parent = teil
		elseif l and l:IsA("Light") and not an then
			l.Enabled = false
		end
	end

	-- Lampen (PointLight/SpotLight/SurfaceLight) und Neon-Teile in objekt: an/aus, Helligkeit, Farbe (mit dauer weich)
	A.licht = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local lichter, neon = lichtTeile(o)
		local farbe = Hilfen.farbe(s.farbe, nil)
		local start: { { b: number, c: Color3 } } = {}
		for i, l in lichter do
			start[i] = { b = l.Brightness, c = l.Color }
		end
		if s.an == true then
			schalte(lichter, neon, true)
		end
		local dauer = s.dauer or 0
		starte("licht:" .. s.objekt, function(t)
			local a = anteil(t, t0, dauer)
			for i, l in lichter do
				if s.helligkeit then
					l.Brightness = start[i].b + (s.helligkeit - start[i].b) * a
				end
				if farbe then
					l.Color = start[i].c:Lerp(farbe, a)
				end
			end
			if a >= 1 and s.an == false then
				schalte(lichter, neon, false)
			end
			return a >= 1
		end, sofort, t0)
	end

	-- Lampen und Neon unregelmäßig flackern lassen; danach an (Standard) oder aus
	A.flackern = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local lichter, neon = lichtTeile(o)
		local dauer = s.dauer or 1
		local ende = s.an ~= false
		starte("licht:" .. s.objekt, function(t)
			local d = t - t0
			if d >= dauer then
				schalte(lichter, neon, ende)
				return true
			end
			local summe, i, an = 0, 0, false
			while true do
				i += 1
				summe += MUSTER[(i - 1) % #MUSTER + 1]
				if summe > d then
					break
				end
				an = not an
			end
			schalte(lichter, neon, an)
			return false
		end, sofort, t0)
	end

	-- Beliebige Eigenschaften weich ändern, z. B. werte = { Transparency = 1, Size = {3, 0.1, 3} }.
	-- alle = true: auch alle Nachkommen, die die Eigenschaft haben (ohne HumanoidRootPart). Dabei zählt
	-- …Transparency relativ zum Ausgangswert: Unsichtbares (Hilfsteile, Text ohne Hintergrund, einzeln
	-- versteckte Requisiten) bleibt unsichtbar, Halbdurchsichtiges (Glas) wird nie deckender als vorher.
	A.tween = function(s, t0, sofort)
		local o = objekt(s.objekt)
		if o == nil or type(s.werte) ~= "table" then
			return
		end
		local liste = if s.alle then o:GetDescendants() else {}
		table.insert(liste, 1, o)
		local ziele: { { inst: Instance, eig: string, von: any, nach: any } } = {}
		local namen: { string } = {}
		for eig in s.werte do
			table.insert(namen, tostring(eig))
		end
		table.sort(namen)
		for _, inst in liste do
			if inst.Name == "HumanoidRootPart" then
				continue
			end
			for eig, wert in s.werte do
				local ok, jetzt = pcall(function()
					return (inst :: any)[eig]
				end)
				if ok and jetzt ~= nil and typeof(jetzt) ~= "Instance" then
					local nach = umwandeln(wert, jetzt)
					if nach ~= nil and s.alle and type(nach) == "number" and string.sub(tostring(eig), -12) == "Transparency" then
						local merk = grund[inst] or {}
						grund[inst] = merk
						if merk[eig] == nil then
							merk[eig] = jetzt -- Ausgangswert beim ersten tween mit alle
						end
						nach = 1 - (1 - math.clamp(nach, 0, 1)) * (1 - math.clamp(merk[eig], 0, 1))
					elseif type(nach) == "number" and grund[inst] and grund[inst][eig] ~= nil then
						grund[inst][eig] = nach -- einzeln geändert: neuer Ausgangswert für tweens mit alle
					end
					if nach ~= nil then
						table.insert(ziele, { inst = inst, eig = eig, von = jetzt, nach = nach })
					end
				end
			end
		end
		if #ziele == 0 then
			warn("[Effekte] tween: nichts zu ändern in " .. tostring(s.objekt))
			return
		end
		local dauer = s.dauer or 0.5
		local stil, richtung = Hilfen.easing(s.stil, s.richtung)
		starte("tween:" .. s.objekt .. ":" .. table.concat(namen, ","), function(t)
			local a = anteil(t, t0, dauer)
			local w = TweenService:GetValue(a, stil, richtung)
			for _, z in ziele do
				pcall(function()
					local x = mische(z.von, z.nach, w, a)
					if z.eig == "MaxVisibleGraphemes" then
						x = math.floor(x + 0.5) -- Schreibmaschine: ganze Zeichen
					end
					(z.inst :: any)[z.eig] = x
				end)
			end
			return a >= 1
		end, sofort, t0)
	end

	A.partikel = function(s)
		local o = objekt(s.objekt)
		if o == nil then
			return
		end
		local liste = o:GetDescendants()
		table.insert(liste, o)
		for _, d in liste do
			if d:IsA("ParticleEmitter") then
				if s.an ~= nil then
					d.Enabled = s.an
				end
				if s.stoss then
					d:Emit(s.stoss)
				end
			elseif s.an ~= nil and (d:IsA("Fire") or d:IsA("Smoke") or d:IsA("Sparkles")) then
				(d :: any).Enabled = s.an
			end
		end
	end

	-- name = Voreinstellung (alles neu), ohne name nur die werte (z. B. { ClockTime = 15 } beim Schnitt, dauer = 0)
	A.lichtstimmung = function(s, _t0, sofort)
		Licht.setze(s.name, s.werte, if sofort then 0 else (s.dauer or 1))
	end

	-- Spiegel von setze: die Regie (Server) setzt die Figur um, beim Spieler käme das erst ein, zwei
	-- Bilder nach dem Schnitt an. Hier wird sie im selben Bild umgesetzt – genau wie die Regie es tut.
	A.setze = function(s)
		local f = Hilfen.figur(szene, s.figur)
		local w = if f then Hilfen.wurzel(f) else nil
		local p = Hilfen.marker(szene, s.punkt)
		local fuss = if f then f:GetAttribute("Regie_Fuss") else nil
		if f and w and p and type(fuss) == "number" and w.Anchored then
			Hilfen.stelle(f, w, fuss, Hilfen.boden(p), p.CFrame.LookVector)
		end
	end

	-- Schritt ausführen (t0 = Szenenzeit des Schritts; sofort = für "vorher")
	function fx.ausfuehren(s: any, t0: number, sofort: boolean)
		local aktion = A[s.was]
		if aktion == nil then
			return
		end
		local ok, err = pcall(aktion, s, t0, sofort)
		if not ok then
			warn(string.format("[Effekte] %s bei t = %.2f ging schief: %s", tostring(s.was), t0, tostring(err)))
		end
	end

	-- Jedes Bild: laufende Effekte auf Zeit t bringen
	function fx.aktualisieren(t: number)
		for i = #laufend, 1, -1 do
			local e = laufend[i]
			if aktuell[e.kanal] ~= e.f then
				table.remove(laufend, i) -- von einem neueren Effekt abgelöst
				continue
			end
			local ok, fertig = pcall(e.f, t)
			if not ok then
				warn("[Effekte] " .. e.kanal .. ": " .. tostring(fertig))
			end
			if not ok or fertig then
				table.remove(laufend, i)
				if aktuell[e.kanal] == e.f then
					aktuell[e.kanal] = nil
				end
			end
		end
	end

	return fx
end

return Effekte
