-- ReplicatedStorage.Baukasten.Werkzeug (ModuleScript) – Baukasten 1.0
-- Helfer für den Bau im Bearbeiten-Modus (execute_luau mit datamodel_type "Edit"), z. B.:
--   local K = Instance.new("Folder")
--   for _, m in game:GetService("ReplicatedStorage"):WaitForChild("Baukasten"):GetChildren() do
--   	if m:IsA("ModuleScript") then m:Clone().Parent = K end
--   end
--   local W = require(K:WaitForChild("Werkzeug"))
--   W.neueSzene("006"); return W.pruefe("006")
-- (Kopien der Module sorgen dafür, dass immer der aktuelle Quelltext geladen wird; ohne die
-- Animationen, die sonst bei jedem Aufruf mitkopiert und im Speicher behalten würden.)
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local StarterGui = game:GetService("StarterGui")
local Players = game:GetService("Players")
local Baukasten = script.Parent -- Nachbar-Module über script.Parent: so lädt auch eine Kopie des Ordners frisch
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))

local W = {}

local function ordnerIn(parent: Instance, name: string): Instance
	local f = parent:FindFirstChild(name)
	if f == nil then
		f = Instance.new("Folder")
		f.Name = name
		f.Parent = parent
	end
	return f :: Instance
end

local function nummer(nr: any): string
	local nnn = Hilfen.nummer(nr)
	if nnn == nil then
		error("Szenen-Nummer von 0 bis 999 erwartet, z. B. \"006\"", 3)
	end
	return nnn
end

-- Ordner Workspace.Szenen.NNN mit Set, Figuren, Kameras, Punkte, Effekte (legt Fehlendes an)
function W.neueSzene(nr: any): Instance
	local nnn = nummer(nr)
	local szene = ordnerIn(ordnerIn(workspace, "Szenen"), nnn)
	for _, name in { "Set", "Figuren", "Kameras", "Punkte", "Effekte" } do
		ordnerIn(szene, name)
	end
	ordnerIn(ReplicatedStorage, "Drehbuecher")
	return szene
end

-- Objekt der Szene über seinen Pfad holen (z. B. "Set.Kabine.Anzeige"); Fehler, wenn es fehlt
function W.objekt(nr: any, pfad: string): Instance
	local o = Hilfen.finde(W.neueSzene(nr), pfad)
	if o == nil then
		error("Objekt fehlt: Workspace.Szenen." .. nummer(nr) .. "." .. pfad, 2)
	end
	return o
end

-- Figur der Szene holen (Model in Figuren); Fehler, wenn sie fehlt
function W.figur(nr: any, name: string): Model
	local m = Hilfen.figur(W.neueSzene(nr), name)
	if m == nil then
		error("Figur fehlt: " .. name .. " (Ordner Figuren der Szene " .. nummer(nr) .. ")", 2)
	end
	return m
end

-- Ursprung der Szene (X = Nummer × 1000): alles der Szene liegt höchstens ±450 Studs davon entfernt
function W.ursprung(nr: any): CFrame
	return Hilfen.ursprung(nummer(nr))
end

-- Marker anlegen oder verschieben: "K01" … (Kamera: CFrame = Kamerabild, Blick = LookVector)
-- oder "P_NAME" (Punkt). fov optional (Attribut FOV am Kamera-Marker).
function W.marker(nr: any, name: string, cf: CFrame, fov: number?): Part
	local szene = W.neueSzene(nr)
	local istPunkt = string.sub(name, 1, 2) == "P_"
	if not istPunkt and not string.match(name, "^K%d%d$") then
		error("Marker heißen K01, K02 … oder P_NAME", 2)
	end
	local ordner = szene:FindFirstChild(if istPunkt then "Punkte" else "Kameras") :: Instance
	local alt = ordner:FindFirstChild(name)
	local p: Part = if alt and alt:IsA("Part") then alt else Instance.new("Part")
	p.Name = name
	p.Anchored = true
	p.CanCollide = false
	p.CanTouch = false
	p.CanQuery = false
	p.CastShadow = false
	p.Transparency = 1
	p.Size = if istPunkt then Vector3.new(2, 0.2, 2) else Vector3.new(1, 1, 1)
	p.CFrame = cf
	if fov then
		p:SetAttribute("FOV", fov)
	end
	p.Parent = ordner
	return p
end

-- Punkt P_NAME auf den Boden legen; blick = Blickrichtung einer Figur, die dort steht
function W.punkt(nr: any, name: string, boden: Vector3, blick: Vector3?): Part
	local pos = boden + Vector3.new(0, 0.1, 0)
	return W.marker(nr, name, CFrame.lookAt(pos, pos + Hilfen.flach(blick or Vector3.new(0, 0, -1))))
end

-- Kamera-Marker auf ein Ziel ausrichten:
--   o.ziel      = Figur ("MAX"), Punkt ("P_BANK") oder Vector3
--   o.winkel    = 0 von vorne (Standard), 90 von links, -90 von rechts (aus Sicht des Ziels), 180 von hinten
--   o.abstand   = Studs (Standard 6); bei fov 50 sichtbar ≈ 0,93 × abstand hoch und 0,52 × abstand breit:
--                 Nah (Kopf + Schultern) 3–4, Halbnah (ab Hüfte) 4–5, ganze Figur 6–7, Totale 9–16
--   o.hoehe     = Kamera höher (+) oder tiefer (–) als der Zielpunkt (Standard 0 = Augenhöhe)
--   o.zielhoehe = Zielpunkt höher/tiefer (Figur: Kopfmitte; Punkt: 3 Studs über dem Boden)
--   o.bildhoehe = wo der Zielpunkt im Bild steht, von oben (Standard 0.4 – sicher im Band 15–65 %)
--   o.fov       = Bildwinkel senkrecht (Standard 50)
--   o.seitlich  = Kamera seitlich versetzen (Studs, + = nach rechts), z. B. über die Schulter
--   o.vorne     = Blickrichtung des Ziels, nur nötig, wenn ziel ein Vector3 ist
function W.kameraAuf(nr: any, name: string, o: { [string]: any }): Part
	local szene = W.neueSzene(nr)
	local ziel: Vector3
	local vorne: Vector3
	if typeof(o.ziel) == "Vector3" then
		ziel, vorne = o.ziel, o.vorne or Vector3.new(0, 0, 1)
	else
		local fig = Hilfen.figur(szene, o.ziel)
		local p = Hilfen.marker(szene, o.ziel)
		if fig then
			local kopf = fig:FindFirstChild("Head")
			ziel = if kopf and kopf:IsA("BasePart") then kopf.Position else fig:GetPivot().Position
			vorne = fig:GetPivot().LookVector
		elseif p then
			ziel = Hilfen.boden(p) + Vector3.new(0, 3, 0)
			vorne = p.CFrame.LookVector
		else
			error("Ziel nicht gefunden: " .. tostring(o.ziel), 2)
		end
	end
	ziel += Vector3.new(0, o.zielhoehe or 0, 0)
	local richtung = CFrame.Angles(0, math.rad(o.winkel or 0), 0) * Hilfen.flach(vorne)
	local pos = ziel + richtung * (o.abstand or 6) + Vector3.new(0, o.hoehe or 0, 0)
	local fov = o.fov or 50
	local cf = CFrame.lookAt(pos, ziel)
	if o.seitlich then
		cf *= CFrame.new(o.seitlich, 0, 0)
	end
	-- nach unten neigen, damit der Zielpunkt bei bildhoehe (von oben) steht statt in der Mitte
	local neigung = math.atan((0.5 - (o.bildhoehe or 0.4)) * 2 * math.tan(math.rad(fov) / 2))
	cf *= CFrame.Angles(-neigung, 0, 0)
	return W.marker(nr, name, cf, fov)
end

-- Neu erzeugte Figur (z. B. von generate_avatar) in die Szene holen: umbenennen (ICH, MAX …),
-- nach Figuren legen, Namensschild aus, Animator sicherstellen, auf einen Punkt stellen.
function W.besetze(nr: any, model: Model, id: string, punktName: string?): Model
	local szene = W.neueSzene(nr)
	model.Name = id
	model.Parent = szene:FindFirstChild("Figuren")
	if punktName then
		W.stelleAuf(nr, id, punktName)
	end
	return model
end

-- Figur auf einen Punkt stellen (Füße auf dem Boden, Blick wie der Punkt)
function W.stelleAuf(nr: any, figurName: string, punktName: string): Model
	local szene = W.neueSzene(nr)
	local m = Hilfen.figur(szene, figurName)
	local p = Hilfen.marker(szene, punktName)
	if m == nil or p == nil then
		error("Figur oder Punkt fehlt: " .. figurName .. " / " .. punktName, 2)
	end
	local hum = m:FindFirstChildOfClass("Humanoid")
	local wurzel = Hilfen.wurzel(m)
	if hum == nil or wurzel == nil then
		error(figurName .. " hat keinen Humanoid oder kein HumanoidRootPart", 2)
	end
	hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None
	hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
	if hum:FindFirstChildOfClass("Animator") == nil then
		Instance.new("Animator").Parent = hum
	end
	wurzel.Anchored = true
	Hilfen.stelle(m, wurzel, Hilfen.fussHoehe(m, wurzel), Hilfen.boden(p), p.CFrame.LookVector)
	return m
end

-- Figur kopieren (z. B. GEIST1 aus DU) und optional auf einen Punkt stellen
function W.klone(nr: any, figurName: string, neuName: string, punktName: string?): Model
	local szene = W.neueSzene(nr)
	local m = Hilfen.figur(szene, figurName)
	if m == nil then
		error("Figur fehlt: " .. figurName, 2)
	end
	local alt = Hilfen.figur(szene, neuName)
	if alt then
		alt:Destroy()
	end
	local kopie = m:Clone()
	kopie.Name = neuName
	kopie.Parent = m.Parent
	if punktName then
		W.stelleAuf(nr, neuName, punktName)
	end
	return kopie
end

-- Eigenen Roblox-Avatar als Figur einsetzen (nur auf ausdrücklichen Wunsch – er ist dann im
-- öffentlichen Video zu sehen). userId = die Zahl aus dem Profil-Link roblox.com/users/<Zahl>/profile.
-- Immer als R15, damit die Animationen passen. Klappt das im Bearbeiten-Modus nicht: generate_avatar.
function W.eigenerAvatar(nr: any, userId: number, id: string, punktName: string?): Model
	local beschreibung: HumanoidDescription
	local ok, err = pcall(function()
		beschreibung = Players:GetHumanoidDescriptionFromUserIdAsync(userId)
	end)
	if not ok then
		error("Avatar-Beschreibung nicht ladbar: " .. tostring(err), 2)
	end
	local model: Model
	ok, err = pcall(function()
		model = Players:CreateHumanoidModelFromDescriptionAsync(beschreibung, Enum.HumanoidRigType.R15)
	end)
	if not ok then
		error("Avatar-Modell nicht erzeugbar (im Bearbeiten-Modus?): " .. tostring(err), 2)
	end
	return W.besetze(nr, model, id, punktName)
end

-- Chip (Text-Schild im Raum, BillboardGui): über dem Kopf einer Figur oder an einem Teil.
-- Aufbau: BillboardGui <name> -> Frame "Chip" (Farbe, runde Ecken) -> TextLabel "Text".
-- Im Drehbuch: { was = "pop", objekt = "Figuren.DU.Head.<name>" } blendet ihn mit Hüpfer ein.
--   o.farbe = Hintergrund (Standard Sicherheitsgelb), o.textfarbe (Standard schwarz),
--   o.breite/o.hoehe = Größe in Studs (Standard 5 × 1.2), o.ueber = Studs über dem Anker
--   (Standard: 3.2 über einem Head, sonst 0), o.vorne = true: nie von Wänden verdeckt (AlwaysOnTop)
function W.chip(anker: Instance, name: string, text: string, o: { [string]: any }?): BillboardGui
	local opt = o or {}
	local teil: Instance? = anker
	if anker:IsA("Model") then
		teil = anker:FindFirstChild("Head") or anker.PrimaryPart or anker:FindFirstChildWhichIsA("BasePart", true)
	end
	if teil == nil or not teil:IsA("BasePart") then
		error("W.chip: kein Teil zum Anhängen in " .. anker:GetFullName(), 2)
	end
	local istKopf = teil.Name == "Head"
	local alt = teil:FindFirstChild(name)
	local bb: BillboardGui = if alt and alt:IsA("BillboardGui") then alt else Instance.new("BillboardGui")
	bb.Name = name
	bb.Size = UDim2.fromScale(opt.breite or 5, opt.hoehe or 1.2) -- Skala = Studs
	bb.StudsOffsetWorldSpace = Vector3.new(0, opt.ueber or (if istKopf then 3.2 else 0), 0)
	bb.LightInfluence = 0
	bb.AlwaysOnTop = opt.vorne == true
	bb.MaxDistance = 1000
	bb.Parent = teil
	local altChip = bb:FindFirstChild("Chip")
	local f: Frame = if altChip and altChip:IsA("Frame") then altChip else Instance.new("Frame")
	f.Name = "Chip"
	f.Size = UDim2.fromScale(1, 1)
	f.BackgroundColor3 = Hilfen.farbe(opt.farbe, Color3.fromRGB(255, 212, 0)) :: Color3
	f.BorderSizePixel = 0
	f.Parent = bb
	if f:FindFirstChildOfClass("UICorner") == nil then
		local ecke = Instance.new("UICorner")
		ecke.CornerRadius = UDim.new(0.25, 0)
		ecke.Parent = f
	end
	local altText = f:FindFirstChild("Text")
	local t: TextLabel = if altText and altText:IsA("TextLabel") then altText else Instance.new("TextLabel")
	t.Name = "Text"
	t.AnchorPoint = Vector2.new(0.5, 0.5)
	t.Position = UDim2.fromScale(0.5, 0.5)
	t.Size = UDim2.fromScale(0.92, 0.8)
	t.BackgroundTransparency = 1
	t.TextScaled = true
	t.Font = Enum.Font.FredokaOne
	t.TextColor3 = Hilfen.farbe(opt.textfarbe, Color3.new(0, 0, 0)) :: Color3
	t.Text = text
	t.Parent = f
	return bb
end

-- Schild auf einer Fläche eines Teils (SurfaceGui, TextLabel heißt "Text").
-- o.seite = "Front" (Standard), "Back", "Top" …; o.farbe = Textfarbe; o.hintergrund = Color3 oder nil (durchsichtig)
function W.schild(teil: BasePart, name: string, text: string, o: { [string]: any }?): SurfaceGui
	local opt = o or {}
	local alt = teil:FindFirstChild(name)
	local sg: SurfaceGui = if alt and alt:IsA("SurfaceGui") then alt else Instance.new("SurfaceGui")
	sg.Name = name
	sg.Face = (Enum.NormalId :: any)[opt.seite or "Front"]
	sg.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	sg.PixelsPerStud = 50
	sg.LightInfluence = opt.licht or 0
	sg.Parent = teil
	local altText = sg:FindFirstChild("Text")
	local t: TextLabel = if altText and altText:IsA("TextLabel") then altText else Instance.new("TextLabel")
	t.Name = "Text"
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundColor3 = opt.hintergrund or Color3.new(1, 1, 1)
	t.BackgroundTransparency = if opt.hintergrund then 0 else 1
	t.TextScaled = true
	t.Font = opt.schrift or Enum.Font.FredokaOne
	t.TextColor3 = opt.farbe or Color3.new(0.1, 0.1, 0.1)
	t.Text = text
	t.Parent = sg
	return sg
end

-- Bearbeiten-Ansicht auf einen Kamera-Marker stellen (danach screen_capture)
function W.zeigeKamera(nr: any, name: string): string
	local szene = W.neueSzene(nr)
	local p = Hilfen.marker(szene, name)
	if p == nil then
		error("Kamera-Marker fehlt: " .. name, 2)
	end
	local cam = workspace.CurrentCamera
	cam.CFrame = p.CFrame
	cam.FieldOfView = tonumber(p:GetAttribute("FOV")) or 70
	return string.format("Ansicht = %s (FOV %d). Jetzt screen_capture.", name, cam.FieldOfView)
end

-- 9:16-Vorschau im Bearbeiten-Modus (StarterGui): dunkelt alles außerhalb ab und zeigt die
-- Bereiche für Hook-Text (oben 15 %) und Untertitel (66–98 %). Vor Play wieder ausschalten!
function W.vorschau(an: boolean): string
	local alt = StarterGui:FindFirstChild("Regie_Vorschau")
	if alt then
		alt:Destroy()
	end
	if not an then
		return "Vorschau aus"
	end
	local sg = Instance.new("ScreenGui")
	sg.Name = "Regie_Vorschau"
	sg.IgnoreGuiInset = true
	sg.ScreenInsets = Enum.ScreenInsets.None
	sg.DisplayOrder = 999
	local streifen = Instance.new("Frame")
	streifen.Name = "Streifen"
	streifen.AnchorPoint = Vector2.new(0.5, 0.5)
	streifen.Position = UDim2.fromScale(0.5, 0.5)
	streifen.Size = UDim2.fromScale(1, 1)
	streifen.BackgroundTransparency = 1
	streifen.Parent = sg
	local seite = Instance.new("UIAspectRatioConstraint")
	seite.AspectRatio = 9 / 16
	seite.AspectType = Enum.AspectType.FitWithinMaxSize
	seite.DominantAxis = Enum.DominantAxis.Height
	seite.Parent = streifen
	local function feld(anker: Vector2, pos: UDim2, groesse: UDim2, farbe: Color3, durch: number, text: string?)
		local f = Instance.new("Frame")
		f.AnchorPoint = anker
		f.Position = pos
		f.Size = groesse
		f.BackgroundColor3 = farbe
		f.BackgroundTransparency = durch
		f.BorderSizePixel = 0
		f.Parent = streifen
		if text then
			local t = Instance.new("TextLabel")
			t.BackgroundTransparency = 1
			t.Size = UDim2.fromScale(1, 1)
			t.Font = Enum.Font.SourceSansBold
			t.TextSize = 18
			t.TextColor3 = Color3.new(1, 1, 1)
			t.Text = text
			t.Parent = f
		end
	end
	local schwarz = Color3.new(0, 0, 0)
	feld(Vector2.new(1, 0.5), UDim2.fromScale(0, 0.5), UDim2.fromScale(40, 40), schwarz, 0.35) -- links
	feld(Vector2.new(0, 0.5), UDim2.fromScale(1, 0.5), UDim2.fromScale(40, 40), schwarz, 0.35) -- rechts
	feld(Vector2.new(0.5, 1), UDim2.fromScale(0.5, 0), UDim2.fromScale(1, 40), schwarz, 0.35) -- oben
	feld(Vector2.new(0.5, 0), UDim2.fromScale(0.5, 1), UDim2.fromScale(1, 40), schwarz, 0.35) -- unten
	feld(Vector2.zero, UDim2.fromScale(0, 0), UDim2.fromScale(1, 0.15), Color3.fromRGB(255, 150, 0), 0.7, "Hook-Text (0–3 s)")
	feld(Vector2.zero, UDim2.fromScale(0, 0.66), UDim2.fromScale(1, 0.32), Color3.fromRGB(0, 140, 255), 0.7, "Untertitel")
	sg.Parent = StarterGui
	return "Vorschau an – vor Play mit W.vorschau(false) ausschalten"
end

-- Testmodus: die Szene hält bei t = sekunden an (nil = aus). Während Play weiterschalten mit
-- execute_luau (Server): workspace:SetAttribute("TestHalt", 5.5) – nur größere Werte; nil = bis zum Ende.
-- Hilfslinien (Hook- und Untertitel-Bereich) im Play-Bild: W.linien(true)
function W.halt(sekunden: number?): string
	workspace:SetAttribute("TestHalt", sekunden)
	return if sekunden then "TestHalt = " .. sekunden .. " s (vor der Aufnahme W.aufraeumen())" else "TestHalt aus"
end

function W.linien(an: boolean): string
	workspace:SetAttribute("TestLinien", if an then true else nil)
	return if an then "TestLinien an (vor der Aufnahme W.aufraeumen())" else "TestLinien aus"
end

-- Alles entfernen, was nicht in die Aufnahme gehört
function W.aufraeumen(): string
	for _, a in { "TestHalt", "TestLinien", "SzenenStart", "SzenenPause", "RegieFehler", "RegieStatus", "KameraZeit", "KameraStatus" } do
		workspace:SetAttribute(a, nil)
	end
	W.vorschau(false)
	workspace.CurrentCamera.FieldOfView = 70
	return "aufgeräumt"
end

-- Prüft Ort, Baukasten, Szene und Drehbuch. Gibt einen Bericht zurück (und druckt ihn).
function W.pruefe(nr: any): string
	local nnn = nummer(nr)
	local zeilen: { string } = {}
	local nF, nH = 0, 0
	local function F(t: string)
		nF += 1
		table.insert(zeilen, "FEHLER: " .. t)
	end
	local function H(t: string)
		nH += 1
		table.insert(zeilen, "HINWEIS: " .. t)
	end
	local function bericht(): string
		table.insert(zeilen, 1, string.format("Prüfung Szene %s (Baukasten %s): %d Fehler, %d Hinweise", nnn, Hilfen.VERSION, nF, nH))
		local text = table.concat(zeilen, "\n")
		print(text)
		return text
	end

	-- Ort
	if Players.CharacterAutoLoads then
		F("Players.CharacterAutoLoads ist an – ausschalten.")
	end
	if workspace.StreamingEnabled then
		F("Workspace.StreamingEnabled ist an – ausschalten.")
	end
	if workspace:FindFirstChild("Baseplate") then
		H("Workspace.Baseplate liegt noch da – nach ServerStorage.Vorlage verschieben.")
	end
	if StarterGui:FindFirstChild("Regie_Vorschau") then
		F("Vorschau-Rahmen in StarterGui – W.vorschau(false).")
	end
	for _, a in { "TestHalt", "TestLinien" } do
		if workspace:GetAttribute(a) ~= nil then
			F("Workspace-Attribut " .. a .. " ist gesetzt – vor der Aufnahme W.aufraeumen().")
		end
	end
	for _, a in { "SzenenStart", "SzenenPause", "RegieFehler", "RegieStatus", "KameraZeit", "KameraStatus" } do
		workspace:SetAttribute(a, nil) -- Reste aus Versuchen
	end
	local aktiv = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if aktiv ~= nnn then
		H("AktiveSzene ist " .. tostring(aktiv) .. " – zum Testen/Aufnehmen auf \"" .. nnn .. "\" stellen.")
	end
	for _, pfad in { "ServerScriptService.Regie", "StarterPlayer.StarterPlayerScripts.Kamera", "ReplicatedStorage.Baukasten.Hilfen",
		"ReplicatedStorage.Baukasten.Drehbuch", "ReplicatedStorage.Baukasten.Licht", "ReplicatedStorage.Baukasten.Effekte",
		"ReplicatedStorage.Baukasten.Werkzeug" } do
		if Hilfen.finde(game, pfad) == nil then
			F(pfad .. " fehlt.")
		end
	end
	local regie, kam = Hilfen.finde(game, "ServerScriptService.Regie"), Hilfen.finde(game, "StarterPlayer.StarterPlayerScripts.Kamera")
	if regie and regie.ClassName ~= "Script" then
		F("ServerScriptService.Regie muss ein Script sein (ist " .. regie.ClassName .. ").")
	end
	if kam and kam.ClassName ~= "LocalScript" then
		F("StarterPlayerScripts.Kamera muss ein LocalScript sein (ist " .. kam.ClassName .. ").")
	end
	local anims = Hilfen.finde(ReplicatedStorage, "Baukasten.Animationen")
	for _, name in { "Gehen", "Stehen" } do
		if anims == nil or anims:FindFirstChild(name) == nil then
			H("Animation „" .. name .. "“ fehlt in Baukasten.Animationen (Standard-Animationen eintragen).")
		end
	end

	-- Szene
	local szene = Hilfen.finde(workspace, "Szenen." .. nnn)
	if szene == nil then
		F("Workspace.Szenen." .. nnn .. " fehlt.")
		return bericht()
	end
	for _, name in { "Set", "Figuren", "Kameras", "Punkte" } do
		if szene:FindFirstChild(name) == nil then
			F("Ordner " .. name .. " fehlt in der Szene.")
		end
	end
	for _, ordnerName in { "Kameras", "Punkte" } do
		local ordner = szene:FindFirstChild(ordnerName)
		for _, m in (if ordner then ordner:GetChildren() else {}) do
			if not m:IsA("BasePart") then
				F(ordnerName .. "." .. m.Name .. " ist kein Part.")
			elseif m.Transparency < 1 or m.CanCollide or not m.Anchored then
				F(ordnerName .. "." .. m.Name .. " muss unsichtbar, verankert und ohne Kollision sein.")
			end
			if ordnerName == "Kameras" and not string.match(m.Name, "^K%d%d$") then
				H("Kameras." .. m.Name .. ": Kamera-Marker heißen K01, K02 …")
			elseif ordnerName == "Punkte" and string.sub(m.Name, 1, 2) ~= "P_" then
				H("Punkte." .. m.Name .. ": Punkte heißen P_…")
			end
		end
	end
	local figuren = szene:FindFirstChild("Figuren")
	local anzahl = 0
	for _, m in (if figuren then figuren:GetChildren() else {}) do
		anzahl += 1
		if m.Name ~= string.upper(m.Name) then
			H("Figuren." .. m.Name .. ": Namen in GROSSBUCHSTABEN wie im Plan (ICH, MAX …).")
		end
		local hum = m:FindFirstChildOfClass("Humanoid")
		if not m:IsA("Model") or hum == nil or Hilfen.wurzel(m :: Model) == nil then
			F("Figuren." .. m.Name .. " ist kein Modell mit Humanoid und HumanoidRootPart.")
		elseif hum.DisplayDistanceType ~= Enum.HumanoidDisplayDistanceType.None then
			hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None -- Namensschild aus
		end
	end
	if anzahl > 12 then
		H(anzahl .. " Figuren – höchstens 12 pro Einstellung.")
	end
	local x0 = (tonumber(nnn) or 0) * 1000
	local weit, skripte, klappe, aehnlich, toene = 0, {}, {}, {}, 0
	local function farbeTesten(d: Instance, c: Color3, gross: boolean)
		local m = Hilfen.magenta(c)
		if m == "klappe" and gross then
			table.insert(klappe, d:GetFullName())
		elseif m then
			table.insert(aehnlich, d:GetFullName())
		end
	end
	for _, d in szene:GetDescendants() do
		if d:IsA("BasePart") then
			if math.abs(d.Position.X - x0) > 450 or math.abs(d.Position.Z) > 450 then
				weit += 1
			end
			local s = d.Size
			if d.Transparency < 0.8 then
				farbeTesten(d, d.Color, math.max(s.X * s.Y, s.Y * s.Z, s.X * s.Z) >= 1)
			end
		elseif d:IsA("LuaSourceContainer") then
			table.insert(skripte, d:GetFullName())
		elseif d:IsA("Sound") then
			toene += 1
		elseif d:IsA("GuiObject") and d.BackgroundTransparency < 0.8 then
			farbeTesten(d, d.BackgroundColor3, true)
		elseif d:IsA("Highlight") then
			farbeTesten(d, d.FillColor, true)
		elseif d:IsA("Light") then
			farbeTesten(d, d.Color, true)
		end
	end
	if weit > 0 then
		H(weit .. " Teile liegen mehr als 450 Studs vom Ursprung (X = " .. x0 .. ") entfernt – Szenen dürfen sich nicht überschneiden.")
	end
	for _, n in skripte do
		F("Skript in der Szene (aus einem Modell?) – löschen: " .. n)
	end
	if toene > 0 then
		H(toene .. " Sound-Objekte in der Szene – Szenen sind stumm, bitte löschen.")
	end
	for _, n in klappe do
		F("Magenta-Fläche (verwechselbar mit der Klappe) – umfärben: " .. n)
	end
	for _, n in aehnlich do
		H("Pink-/lilafarben – große Flächen vermeiden: " .. n)
	end

	-- Drehbuch (frische Kopie laden, damit Änderungen sicher ankommen)
	local modul = Hilfen.finde(ReplicatedStorage, "Drehbuecher." .. nnn)
	if modul == nil or not modul:IsA("ModuleScript") then
		F("ReplicatedStorage.Drehbuecher." .. nnn .. " (ModuleScript) fehlt.")
		return bericht()
	end
	local kopie = modul:Clone()
	local ok, db = pcall(require, kopie)
	kopie:Destroy()
	if not ok then
		ok, db = pcall(require, modul)
	end
	if not ok then
		F("Drehbuch lädt nicht: " .. tostring(db))
		return bericht()
	end
	local plan = Drehbuch.pruefen(db, szene, nil)
	for _, t in plan.fehler do
		F("Drehbuch: " .. t)
	end
	for _, t in plan.hinweise do
		H("Drehbuch: " .. t)
	end
	table.insert(zeilen, string.format("Drehbuch: %d Schritte, %d Einstellungen (%d Kamera-Schritte), laenge %.2f s, Endklappe bei %.2f s.",
		#plan.schritte, plan.einstellungen, plan.kameras, plan.laenge, plan.ende))
	return bericht()
end

return W
