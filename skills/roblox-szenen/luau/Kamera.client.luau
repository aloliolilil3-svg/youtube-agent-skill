-- StarterPlayer.StarterPlayerScripts.Kamera (LocalScript) – Baukasten 1.0
-- Bild-Teil der Szene (läuft beim Spieler, also genau im aufgenommenen Bild):
--   Startklappe (ganzes Bild exakt RGB 255/0/255, kein Text) bis t = 0,
--   9:16-Balken, Kamera-Schnitte/-Fahrten, Blenden, Wackeln, alle Bild-Effekte (Modul Effekte),
--   Endklappe (1,5 s Magenta) und danach schwarzes Bild „FERTIG – Aufnahme stoppen“.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local StarterGui = game:GetService("StarterGui")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")
local ContentProvider = game:GetService("ContentProvider")

local MAGENTA = Color3.fromRGB(255, 0, 255) -- exakt so lassen: daran erkennt die Pipeline die Klappen
local SCHWARZ = Color3.new(0, 0, 0)
local spieler = Players.LocalPlayer

-- 1) Sofort: Bildschirm-GUI mit der Startklappe ---------------------------------------
local gui = Instance.new("ScreenGui")
gui.Name = "Regie_Bild"
gui.IgnoreGuiInset = true
gui.ScreenInsets = Enum.ScreenInsets.None -- wirklich das ganze Bild, auch unter der Leiste oben
gui.ResetOnSpawn = false
gui.DisplayOrder = 1000
gui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling

local function flaeche(name: string, farbe: Color3, z: number): Frame
	local f = Instance.new("Frame")
	f.Name = name
	f.BackgroundColor3 = farbe
	f.BackgroundTransparency = 0
	f.BorderSizePixel = 0
	f.Position = UDim2.fromScale(0, 0)
	f.Size = UDim2.fromScale(1, 1)
	f.ZIndex = z
	f.Parent = gui
	return f
end

local function schrift(parent: Instance, name: string, groesse: number, farbe: Color3, z: number): TextLabel
	local t = Instance.new("TextLabel")
	t.Name = name
	t.BackgroundTransparency = 1
	t.Font = Enum.Font.SourceSansBold
	t.TextSize = groesse
	t.TextColor3 = farbe
	t.TextWrapped = true
	t.ZIndex = z
	t.Parent = parent
	return t
end

local blende = flaeche("Blende", SCHWARZ, 10)
blende.BackgroundTransparency = 1
local linien = flaeche("TestLinien", SCHWARZ, 15) -- nur mit TestLinien: Hook- und Untertitel-Bereich
linien.BackgroundTransparency = 1
linien.Visible = false
for _, z in { { 0, 0.15, Color3.fromRGB(255, 150, 0), "Hook-Text 0–3 s" }, { 0.66, 0.32, Color3.fromRGB(0, 140, 255), "Untertitel" } } do
	local zone = Instance.new("Frame")
	zone.BackgroundColor3 = z[3]
	zone.BackgroundTransparency = 0.7
	zone.BorderSizePixel = 0
	zone.Position = UDim2.fromScale(0, z[1])
	zone.Size = UDim2.fromScale(1, z[2])
	zone.ZIndex = 16
	zone.Parent = linien
	local t = schrift(zone, "Text", 16, Color3.new(1, 1, 1), 17)
	t.Size = UDim2.fromScale(1, 1)
	t.Text = z[4]
end
local balken: { [string]: Frame } = {}
for _, name in { "Links", "Rechts", "Oben", "Unten" } do
	local b = flaeche("Balken" .. name, SCHWARZ, 20)
	b.Size = UDim2.fromOffset(0, 0)
	b.Visible = false
	balken[name] = b
end
local testText = schrift(gui, "Testmodus", 18, Color3.fromRGB(255, 220, 0), 30)
testText.Position = UDim2.fromOffset(8, 8)
testText.Size = UDim2.fromOffset(280, 80)
testText.TextXAlignment = Enum.TextXAlignment.Left
testText.TextYAlignment = Enum.TextYAlignment.Top
testText.Visible = false
local klappe = flaeche("Klappe", MAGENTA, 100) -- ganzes Bild, ohne Text, ohne Rand
local schluss = flaeche("Schluss", SCHWARZ, 110)
schluss.Visible = false
local schlussText = schrift(schluss, "Text", 24, Color3.new(1, 1, 1), 111)
schlussText.AnchorPoint = Vector2.new(0.5, 0.5)
schlussText.Position = UDim2.fromScale(0.5, 0.5)
schlussText.Size = UDim2.fromScale(0.9, 0.3)
schlussText.Text = "FERTIG – Aufnahme stoppen"

gui.Parent = spieler:WaitForChild("PlayerGui")
print("[Kamera] Startklappe an")
workspace:SetAttribute("KameraStatus", "Startklappe")

-- Roblox-Oberfläche und Mauszeiger ausblenden (nichts davon soll im Video sein)
UserInputService.MouseIconEnabled = false
task.spawn(function()
	for _ = 1, 40 do
		local a = pcall(function()
			StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.All, false)
		end)
		local b = pcall(function()
			StarterGui:SetCore("TopbarEnabled", false)
		end)
		if a and b then
			break
		end
		task.wait(0.25)
	end
end)

local fehlerGezeigt = false
local function zeigeFehler(text: string)
	if fehlerGezeigt then
		return
	end
	fehlerGezeigt = true
	warn("[Kamera] FEHLER: " .. text)
	workspace:SetAttribute("KameraStatus", "Fehler")
	pcall(function()
		RunService:UnbindFromRenderStep("RegieKamera")
	end)
	klappe.Visible = false -- dunkelrot statt Magenta: so eine Aufnahme ist unbrauchbar
	for _, b in balken do
		b.Visible = false
	end
	schluss.BackgroundColor3 = Color3.fromRGB(90, 0, 0)
	schluss.Visible = true
	schlussText.Text = "FEHLER – nicht aufnehmen. Sag Claude Bescheid:\n" .. text
end

local function regieFehlerPruefen()
	local f = workspace:GetAttribute("RegieFehler")
	if type(f) == "string" and f ~= "" then
		zeigeFehler("Regie: " .. f)
	end
end
workspace:GetAttributeChangedSignal("RegieFehler"):Connect(regieFehlerPruefen)

-- 9:16-Balken: alles außerhalb des mittigen 9:16-Streifens schwarz (Breite = Höhe × 9 / 16)
local function balkenSetzen(sichtbar: boolean)
	local g = gui.AbsoluteSize
	local w, h = g.X, g.Y
	if w <= 0 or h <= 0 then
		local v = workspace.CurrentCamera.ViewportSize
		w, h = v.X, v.Y
	end
	local bw, bh = w, h
	if w / h > 9 / 16 then
		bw = math.floor(h * 9 / 16 + 0.5)
	else
		bh = math.floor(w * 16 / 9 + 0.5)
	end
	local x0 = math.floor((w - bw) / 2)
	local y0 = math.floor((h - bh) / 2)
	balken.Links.Position, balken.Links.Size = UDim2.fromOffset(0, 0), UDim2.fromOffset(x0, h)
	balken.Rechts.Position, balken.Rechts.Size = UDim2.fromOffset(x0 + bw, 0), UDim2.fromOffset(w - x0 - bw, h)
	balken.Oben.Position, balken.Oben.Size = UDim2.fromOffset(0, 0), UDim2.fromOffset(w, y0)
	balken.Unten.Position, balken.Unten.Size = UDim2.fromOffset(0, y0 + bh), UDim2.fromOffset(w, h - y0 - bh)
	for _, b in balken do
		b.Visible = sichtbar
	end
	linien.Position, linien.Size = UDim2.fromOffset(x0, y0), UDim2.fromOffset(bw, bh)
end

-- 2) Szene laden, Drehbuch prüfen, Kamera vorbereiten ----------------------------------
local function hauptteil()
	if not game:IsLoaded() then
		game.Loaded:Wait()
	end
	regieFehlerPruefen()
	local Baukasten = ReplicatedStorage:WaitForChild("Baukasten", 20)
	if Baukasten == nil then
		return zeigeFehler("ReplicatedStorage.Baukasten fehlt.")
	end
	local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
	local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))
	local Effekte = require(Baukasten:WaitForChild("Effekte"))

	local nnn = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if nnn == nil then
		return zeigeFehler('Workspace-Attribut "AktiveSzene" fehlt (z. B. "006").')
	end
	local szenen = workspace:WaitForChild("Szenen", 20)
	local szene = szenen and szenen:WaitForChild(nnn, 20)
	local ordner = ReplicatedStorage:WaitForChild("Drehbuecher", 20)
	local modul = ordner and ordner:WaitForChild(nnn, 20)
	if szene == nil or modul == nil or not modul:IsA("ModuleScript") then
		return zeigeFehler("Szene " .. nnn .. " oder ihr Drehbuch fehlt.")
	end
	local geladen, db = pcall(require, modul)
	if not geladen then
		return zeigeFehler("Drehbuch " .. nnn .. ": " .. tostring(db))
	end
	local plan = Drehbuch.pruefen(db, szene, "client")
	if not plan.ok then
		return zeigeFehler(table.concat(plan.fehler, "\n"))
	end

	-- Testmodus (TestHalt / TestLinien): keine Endklappe, Hinweis und Zeit im linken Balken
	local test = false
	local function testPruefen()
		local mitLinien = workspace:GetAttribute("TestLinien") == true
		linien.Visible = mitLinien
		if (workspace:GetAttribute("TestHalt") ~= nil or mitLinien) and not test then
			test = true
			testText.Text = "TESTMODUS – nicht aufnehmen"
			testText.Visible = true
			warn("[Kamera] TESTMODUS – vor der Aufnahme TestHalt/TestLinien entfernen.")
		end
	end
	testPruefen()

	-- Kamera-Einstellungen in Reihenfolge
	local einstellungen = {}
	for _, e in plan.schritte do
		if e.s.was == "kamera" then
			local marker = Hilfen.marker(szene, e.s.ziel) :: BasePart
			local stil, richtung = Hilfen.easing(e.s.stil, e.s.richtung)
			table.insert(einstellungen, {
				t = e.t, bis = e.bis or plan.ende, name = e.s.ziel, cf = marker.CFrame,
				fov = e.s.fov or tonumber(marker:GetAttribute("FOV")) or 70,
				dauer = e.s.dauer or 0, stil = stil, richtung = richtung, schieben = e.s.schieben or 0,
				blick = e.s.blick, blickhoehe = e.s.blickhoehe or 0, folge = e.s.folge,
			})
		end
	end
	local clientSchritte = {}
	local fx = Effekte.neu(szene)
	for _, liste in { plan.vorher, plan.schritte } do
		for _, e in liste do
			if e.seite == "client" then
				fx.merken(e.s.objekt) -- Pfade auflösen, solange noch nichts versteckt ist
			end
		end
	end
	for _, e in plan.schritte do
		if e.seite == "client" or e.s.was == "setze" then -- setze: Spiegel im selben Bild wie der Schnitt
			table.insert(clientSchritte, e)
		end
	end

	-- Inhalte vorladen (Texturen, Meshes, Animationen), höchstens 10 s
	local laden: { Instance } = { szene }
	for _, ref in plan.animationen do
		local anim = Hilfen.animation(ref)
		if anim then
			table.insert(laden, anim)
		end
	end
	local vorgeladen = false
	task.spawn(function()
		pcall(function()
			ContentProvider:PreloadAsync(laden)
		end)
		vorgeladen = true
	end)
	local bisLaden = os.clock() + 10
	while not vorgeladen and os.clock() < bisLaden do
		task.wait(0.1)
	end

	local kamera = workspace.CurrentCamera
	kamera.CameraType = Enum.CameraType.Scriptable
	kamera.CFrame = einstellungen[1].cf
	kamera.FieldOfView = einstellungen[1].fov

	-- Blende (schwarz) und Wackeln
	local deckVon, deckNach, deckT0, deckDauer = 0, 0, 0, 0 -- Deckkraft 0 = klar, 1 = schwarz
	local wackelT0, wackelBis, wackelStaerke = 0, -1, 0
	local function deckkraft(t: number): number
		if deckDauer <= 0 then
			return deckNach
		end
		local a = math.clamp((t - deckT0) / deckDauer, 0, 1)
		return deckVon + (deckNach - deckVon) * a
	end

	-- Anfangszustand aus "vorher" (z. B. Blende aus Schwarz, versteckte Objekte)
	for _, e in plan.vorher do
		if e.s.was == "blende" then
			deckNach = math.clamp(e.s.nach or 1, 0, 1)
			deckDauer = 0
		elseif e.seite == "client" then
			fx.ausfuehren(e.s, 0, true)
		end
	end
	blende.BackgroundTransparency = 1 - deckkraft(0)

	-- 3) Bereit melden und auf t = 0 warten ---------------------------------------------
	local ev = ReplicatedStorage:WaitForChild("RegieBereit", 30)
	if ev == nil or not ev:IsA("RemoteEvent") then
		return zeigeFehler("Die Regie antwortet nicht – fehlt ServerScriptService.Regie?")
	end
	local gemeldet = workspace:GetServerTimeNow()
	ev:FireServer()
	workspace:SetAttribute("KameraStatus", "bereit")
	local start = 0 -- Serverzeit von t = 0 (setzt die Regie; im Testmodus verschiebt sie ihn)
	local bisStart = os.clock() + 45
	while start == 0 do
		local wert = workspace:GetAttribute("SzenenStart")
		if type(wert) == "number" and wert > gemeldet then -- alte Werte ignorieren
			start = wert
		elseif fehlerGezeigt then
			return
		elseif os.clock() > bisStart then
			return zeigeFehler("Die Regie startet die Szene nicht (SzenenStart fehlt).")
		else
			task.wait(0.03)
		end
	end

	-- Szenenzeit wie bei der Regie: läuft ab SzenenStart, steht bei SzenenPause (Testmodus)
	local pauseT: number? = nil
	local startBeiPause = 0
	local function uhr(): number
		local s = workspace:GetAttribute("SzenenStart")
		if type(s) == "number" and s > gemeldet then
			start = s
		end
		local p = workspace:GetAttribute("SzenenPause")
		if type(p) == "number" then
			if pauseT == nil then
				startBeiPause = start
			end
			pauseT = p
		elseif pauseT ~= nil and start ~= startBeiPause then
			pauseT = nil -- die Regie hat den Start verschoben: weiter
		end
		local angehalten = pauseT
		if angehalten then
			return angehalten
		end
		local t = workspace:GetServerTimeNow() - start
		local halt = tonumber(workspace:GetAttribute("TestHalt"))
		if halt and t > halt and t - halt < 0.25 then
			t = halt -- nicht über den Halt hinaus, bis die Pause der Regie ankommt
		end
		return t
	end

	-- 4) Jedes Bild: Phase, Balken, Schritte, Kamera ---------------------------------------
	local aktiv = 0
	local vonCF, vonFOV = kamera.CFrame, kamera.FieldOfView
	local folgeStart: Vector3? = nil
	local naechster = 1
	local letztePhase = ""
	local letzteAnzeige = -1

	local function zielPunkt(name: any): Vector3?
		local f = Hilfen.figur(szene, name)
		if f then
			local kopf = f:FindFirstChild("Head")
			if kopf and kopf:IsA("BasePart") then
				return kopf.Position
			end
			return f:GetPivot().Position
		end
		local p = Hilfen.marker(szene, name)
		return if p then p.Position else nil
	end

	local function kameraBild(t: number): (CFrame, number)
		local k = einstellungen[math.max(aktiv, 1)]
		if aktiv == 0 then
			return k.cf, k.fov
		end
		local cf = k.cf
		if k.folge and folgeStart then
			local jetzt = zielPunkt(k.folge)
			if jetzt then
				cf = cf + (jetzt - folgeStart) -- mitfahren
			end
		end
		if k.schieben ~= 0 then -- langsam heran (positiv) oder zurück (negativ) über die ganze Einstellung
			local a = math.clamp((t - k.t) / math.max(k.bis - k.t, 0.05), 0, 1)
			cf = cf * CFrame.new(0, 0, -k.schieben * a)
		end
		if k.blick then
			local z = zielPunkt(k.blick)
			if z then
				cf = CFrame.lookAt(cf.Position, z + Vector3.new(0, k.blickhoehe, 0))
			end
		end
		local fov = k.fov
		if k.dauer > 0 then -- Kamerafahrt vom letzten Bild hierher
			local a = math.clamp((t - k.t) / k.dauer, 0, 1)
			local w = TweenService:GetValue(a, k.stil, k.richtung)
			cf = vonCF:Lerp(cf, w)
			fov = vonFOV + (fov - vonFOV) * w
		end
		return cf, fov
	end

	local function aktiviere(t: number)
		-- Startbild einer Fahrt = Bild der bisherigen Einstellung in diesem Moment. Stimmt auch, wenn
		-- Schnitt und Fahrt im selben Bild starten („K12 → K13, Push-in“: beide kamera-Schritte mit gleichem t).
		local cf, fov = kameraBild(t)
		aktiv += 1
		local k = einstellungen[aktiv]
		if k == nil then
			return
		end
		vonCF, vonFOV = cf, fov
		folgeStart = if k.folge then zielPunkt(k.folge) else nil
		print(string.format("[Kamera] %6.2f s  %s%s", t, k.name, if k.dauer > 0 then " (Fahrt)" else ""))
	end

	local function ausloesen(e: any)
		local s = e.s
		if s.was == "kamera" then
			aktiviere(e.t)
		elseif s.was == "blende" then
			deckVon, deckNach = deckkraft(e.t), math.clamp(s.nach or 1, 0, 1)
			deckT0, deckDauer = e.t, s.dauer or 0.5
		elseif s.was == "wackeln" then
			wackelT0, wackelBis, wackelStaerke = e.t, e.t + (s.dauer or 0.6), s.staerke or 0.25
		else
			fx.ausfuehren(s, e.t, false)
		end
	end

	local function wackeln(t: number): CFrame
		if t >= wackelBis or wackelBis <= wackelT0 then
			return CFrame.identity
		end
		local s = wackelStaerke * (1 - (t - wackelT0) / (wackelBis - wackelT0))
		local z = t * 23
		return CFrame.new(math.noise(z, 0.1) * s, math.noise(z, 0.5) * s, 0)
			* CFrame.Angles(math.rad(math.noise(z, 0.9) * s * 6), math.rad(math.noise(z, 1.3) * s * 6), 0)
	end

	local function bild()
		testPruefen()
		local t = uhr()
		local phase = Drehbuch.phase(t, plan.ende, test)
		if phase ~= letztePhase then
			letztePhase = phase
			workspace:SetAttribute("KameraStatus", phase)
			if phase == "szene" then
				print(string.format("[Kamera] Startklappe aus – t = 0 (Endklappe bei %.2f s)", plan.ende))
			elseif phase == "endklappe" then
				print("[Kamera] Endklappe an")
			end
		end
		local k = workspace.CurrentCamera
		if k.CameraType ~= Enum.CameraType.Scriptable then
			k.CameraType = Enum.CameraType.Scriptable
		end
		if phase == "fertig" then
			klappe.Visible = false
			balkenSetzen(false)
			schluss.Visible = true
			print("[Kamera] FERTIG – Aufnahme stoppen")
			RunService:UnbindFromRenderStep("RegieKamera")
			return
		end
		if test and t >= plan.ende + Drehbuch.ENDKLAPPE then
			klappe.Visible = false
			balkenSetzen(false)
			schlussText.Text = "TESTMODUS beendet – so eine Aufnahme nicht hochladen"
			schluss.Visible = true
			workspace:SetAttribute("KameraStatus", "Testende")
			print("[Kamera] Testlauf beendet")
			RunService:UnbindFromRenderStep("RegieKamera")
			return
		end
		klappe.Visible = phase == "start" or phase == "endklappe" -- Klappe: ganzes Bild, keine Balken
		balkenSetzen(phase == "szene")
		if test then
			testText.Text = string.format("TESTMODUS – nicht aufnehmen\nt = %.2f s%s", t, if pauseT then " (Halt)" else "")
		end
		while naechster <= #clientSchritte and clientSchritte[naechster].t <= t do
			ausloesen(clientSchritte[naechster])
			naechster += 1
		end
		fx.aktualisieren(t)
		local cf, fov = kameraBild(t)
		k.CFrame = cf * wackeln(t)
		k.FieldOfView = fov
		blende.BackgroundTransparency = 1 - deckkraft(t)
		if math.abs(t - letzteAnzeige) >= 0.1 then
			letzteAnzeige = t
			workspace:SetAttribute("KameraZeit", math.floor(t * 100) / 100)
		end
	end

	RunService:BindToRenderStep("RegieKamera", Enum.RenderPriority.Camera.Value + 1, function()
		local ok, err = pcall(bild)
		if not ok then
			zeigeFehler("Kamera: " .. tostring(err))
		end
	end)
	return
end

local ok, err = pcall(hauptteil)
if not ok then
	zeigeFehler("Kamera-Skript: " .. tostring(err))
end
