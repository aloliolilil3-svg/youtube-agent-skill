-- ServerScriptService.Regie (Script) – Baukasten 1.0
-- Server-Teil der Szene: Uhr, Licht-Grundstimmung und Figuren (setzen, gehen, Animationen, schauen).
-- Bild, Kamera, Klappen und alle Bild-Effekte macht das LocalScript StarterPlayerScripts.Kamera.
-- Ablauf: Szene aus Workspace-Attribut "AktiveSzene" vorbereiten -> auf die Kamera warten
-- -> "vorher" anwenden -> Workspace-Attribut "SzenenStart" (Serverzeit von t = 0) setzen
-- -> Figuren-Schritte zur richtigen Zeit ausführen. Status steht im Workspace-Attribut
-- "RegieStatus" (Vorbereitung, wartet auf Kamera, läuft, Testhalt, fertig, Testende, Fehler).
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ServerStorage = game:GetService("ServerStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
local Lighting = game:GetService("Lighting")

local Baukasten = ReplicatedStorage:WaitForChild("Baukasten")
local Hilfen = require(Baukasten:WaitForChild("Hilfen"))
local Drehbuch = require(Baukasten:WaitForChild("Drehbuch"))
local Licht = require(Baukasten:WaitForChild("Licht"))

local VORLAUF = 2.0 -- Sekunden zwischen „Kamera bereit“ und t = 0 (so lange steht die Startklappe mindestens)

local function log(text: string)
	print("[Regie] " .. text)
end

local function hinweis(text: string)
	warn("[Regie] " .. text)
end

local function abbruch(text: string)
	warn("[Regie] FEHLER: " .. text)
	workspace:SetAttribute("RegieStatus", "Fehler")
	workspace:SetAttribute("RegieFehler", text)
end

workspace:SetAttribute("SzenenStart", nil)
workspace:SetAttribute("SzenenPause", nil)
workspace:SetAttribute("RegieFehler", nil)
workspace:SetAttribute("RegieStatus", "Vorbereitung")

-- Die Kamera (Client) meldet sich hierüber, sobald sie die Startklappe zeigt und alles geladen hat
local alt = ReplicatedStorage:FindFirstChild("RegieBereit")
if alt then
	alt:Destroy()
end
local bereitEvent = Instance.new("RemoteEvent")
bereitEvent.Name = "RegieBereit"
local kameraBereit = false
bereitEvent.OnServerEvent:Connect(function()
	kameraBereit = true
end)
bereitEvent.Parent = ReplicatedStorage

type Figur = {
	name: string,
	model: Model,
	hum: Humanoid,
	wurzel: BasePart,
	animator: Animator,
	fuss: number,
	versatz: CFrame,
	spuren: { [string]: AnimationTrack },
	ruhe: AnimationTrack?,
	unterwegs: boolean,
}

local function hauptteil()
	-- 1) Szene und Drehbuch finden -------------------------------------------
	local nnn = Hilfen.nummer(workspace:GetAttribute("AktiveSzene"))
	if nnn == nil then
		return abbruch('Workspace-Attribut "AktiveSzene" fehlt oder ist keine Nummer (z. B. "006").')
	end
	if workspace.StreamingEnabled then
		return abbruch("Workspace.StreamingEnabled ist an – im Bearbeiten-Modus ausschalten (sonst fehlen Teile der Szene).")
	end
	local szenen = workspace:FindFirstChild("Szenen")
	local szene = szenen and szenen:FindFirstChild(nnn)
	if szenen == nil or szene == nil then
		return abbruch("Szene fehlt: Workspace.Szenen." .. nnn)
	end
	local modul = Hilfen.finde(ReplicatedStorage, "Drehbuecher." .. nnn)
	if modul == nil or not modul:IsA("ModuleScript") then
		return abbruch("Drehbuch fehlt: ReplicatedStorage.Drehbuecher." .. nnn .. " (ModuleScript)")
	end
	local geladen, db = pcall(require, modul)
	if not geladen then
		return abbruch("Drehbuch " .. nnn .. " hat einen Fehler: " .. tostring(db))
	end
	local plan = Drehbuch.pruefen(db, szene, "server")
	for _, h in plan.hinweise do
		hinweis("Hinweis: " .. h)
	end
	if not plan.ok then
		return abbruch(table.concat(plan.fehler, " | "))
	end

	-- 2) Andere Szenen wegräumen (nur in diesem Testlauf – die Datei bleibt unverändert)
	local lager = Instance.new("Folder")
	lager.Name = "Regie_Lager"
	lager.Parent = ServerStorage
	for _, andere in szenen:GetChildren() do
		if andere ~= szene then
			andere.Parent = lager
		end
	end

	-- 3) Licht ----------------------------------------------------------------
	Licht.setze(db.licht or "Neutral", db.lichtwerte, 0)
	if db.unschaerfe ~= true then
		for _, e in Lighting:GetChildren() do
			if e:IsA("DepthOfFieldEffect") or e:IsA("BlurEffect") then
				e.Enabled = false -- Schärfe für gut lesbare Bilder
			end
		end
	end

	-- 4) Figuren vorbereiten --------------------------------------------------
	local figuren: { [string]: Figur } = {}
	local ordner = szene:FindFirstChild("Figuren")
	for _, m in (if ordner then ordner:GetChildren() else {}) do
		if not m:IsA("Model") then
			continue
		end
		local hum = m:FindFirstChildOfClass("Humanoid")
		local wurzel = Hilfen.wurzel(m)
		if hum == nil or wurzel == nil then
			hinweis("Figur " .. m.Name .. " hat keinen Humanoid oder kein HumanoidRootPart – wird nicht gesteuert.")
			continue
		end
		-- Skripte der Figur (z. B. ein eigenes Animate) abschalten: die Regie steuert alles
		for _, d in m:GetDescendants() do
			if d:IsA("BaseScript") then
				d.Enabled = false
			end
		end
		hum.DisplayDistanceType = Enum.HumanoidDisplayDistanceType.None -- keine Namen über den Köpfen
		hum.HealthDisplayType = Enum.HumanoidHealthDisplayType.AlwaysOff
		hum.BreakJointsOnDeath = false
		hum.RequiresNeck = false
		for _, zustand in { Enum.HumanoidStateType.FallingDown, Enum.HumanoidStateType.Ragdoll, Enum.HumanoidStateType.Dead } do
			hum:SetStateEnabled(zustand, false)
		end
		local animator = hum:FindFirstChildOfClass("Animator")
		if animator == nil then
			animator = Instance.new("Animator")
			animator.Parent = hum
		end
		local a = animator :: Animator
		pcall(function()
			a.PreferLodEnabled = false -- immer flüssig animieren
		end)
		for _, spur in a:GetPlayingAnimationTracks() do
			spur:Stop(0)
		end
		-- Wurzel verankert; Körperteile, Accessoires und angeschweißte Requisiten (z. B. Handy per
		-- WeldConstraint an der Hand) beweglich – Animationen bewegen die Gelenke, Requisiten gehen mit
		for _, teil in m:GetDescendants() do
			if teil:IsA("BasePart") then
				if teil == wurzel then
					teil.Anchored = true
				elseif teil.Parent == m or (teil.Parent and teil.Parent:IsA("Accessory")) or #teil:GetJoints() > 0 then
					teil.Anchored = false
				end
			end
		end
		figuren[m.Name] = {
			name = m.Name, model = m, hum = hum, wurzel = wurzel, animator = a,
			fuss = Hilfen.fussHoehe(m, wurzel), versatz = wurzel.CFrame:ToObjectSpace(m:GetPivot()),
			spuren = {}, ruhe = nil, unterwegs = false,
		}
		m:SetAttribute("Regie_Fuss", figuren[m.Name].fuss) -- für den setze-Spiegel der Kamera
	end

	-- Animationen: Spur je Figur und Animation (einmal laden, dann wiederverwenden)
	local gemeldet: { [string]: boolean } = {}
	local function spurFuer(f: Figur, ref: any): AnimationTrack?
		local schluessel = if typeof(ref) == "Instance" then ref:GetFullName() else tostring(ref)
		local spur = f.spuren[schluessel]
		if spur then
			return spur
		end
		local anim, grund = Hilfen.animation(ref)
		if anim == nil then
			if not gemeldet[schluessel] then
				gemeldet[schluessel] = true
				hinweis(tostring(grund))
			end
			return nil
		end
		local ok, neu = pcall(function()
			return f.animator:LoadAnimation(anim)
		end)
		if not ok or neu == nil then
			hinweis(f.name .. ": Animation " .. schluessel .. " lädt nicht (" .. tostring(neu) .. ")")
			return nil
		end
		f.spuren[schluessel] = neu
		return neu
	end

	local zuLaden: { AnimationTrack } = {}
	local function vormerken(name: any, ref: any)
		local f = figuren[name]
		local spur = f and spurFuer(f, ref)
		if spur then
			table.insert(zuLaden, spur)
		end
	end
	for _, liste in { plan.vorher, plan.schritte } do
		for _, e in liste do
			if e.s.was == "animation" or (e.s.was == "stopp" and e.s.anim ~= nil) then
				vormerken(e.s.figur, e.s.anim)
			elseif e.s.was == "gehe" then
				vormerken(e.s.figur, e.s.anim or "Gehen")
			end
		end
	end
	if db.ruhe ~= false then
		for _, f in figuren do
			local spur = spurFuer(f, "Stehen")
			if spur then
				spur.Looped = true
				spur.Priority = Enum.AnimationPriority.Idle
				f.ruhe = spur
				table.insert(zuLaden, spur)
			end
		end
	end
	local frist = os.clock() + 8
	while os.clock() < frist do
		local alle = true
		for _, spur in zuLaden do
			if spur.Length <= 0 then
				alle = false
				break
			end
		end
		if alle then
			break
		end
		task.wait(0.1)
	end
	for _, spur in zuLaden do
		if spur.Length <= 0 then
			hinweis("Animation lädt nicht (Länge 0 – fremde Animation ohne Rechte?): " .. tostring(spur.Animation and spur.Animation.AnimationId))
		end
	end
	for _, f in figuren do
		local ruhe = f.ruhe
		if ruhe then
			ruhe:Play(0)
			if ruhe.Length > 0 then
				ruhe.TimePosition = math.random() * ruhe.Length -- nicht alle im Gleichtakt
			end
		end
	end

	local function drehe(f: Figur, richtung: Vector3, dauer: number)
		if not f.wurzel.Anchored then
			return
		end
		local start = f.wurzel.CFrame
		local pos = start.Position
		local ziel = CFrame.lookAt(pos, pos + Hilfen.flach(richtung, start.LookVector))
		if dauer <= 0 then
			f.model:PivotTo(ziel * f.versatz)
			return
		end
		local t0 = os.clock()
		repeat
			local a = math.min((os.clock() - t0) / dauer, 1)
			local cf = start:Lerp(ziel, TweenService:GetValue(a, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut))
			f.model:PivotTo(cf * f.versatz)
			if a < 1 then
				RunService.Heartbeat:Wait()
			end
		until a >= 1
	end

	-- Laufende Aktions-Animationen einer Figur beenden (die Ruhe-Animation läuft weiter)
	local function stoppeAktionen(f: Figur, blend: number, ausser: AnimationTrack?)
		for _, spur in f.spuren do
			if spur ~= f.ruhe and spur ~= ausser and spur.IsPlaying then
				spur:Stop(blend)
			end
		end
	end

	-- 5) Aktionen der Figuren --------------------------------------------------------
	-- Jede bekommt den Schritt s und sofort (true in "vorher": ohne Dauer, sofort fertig).
	-- Eine neue Animation (oder gehe) beendet gehaltene/laufende Aktionen – außer mit mischen = true.
	local aktionen: { [string]: (any, boolean) -> () } = {}

	aktionen.setze = function(s, _sofort)
		local f, p = figuren[s.figur], Hilfen.marker(szene, s.punkt)
		if f and p then
			local war = f.wurzel.Anchored
			f.wurzel.Anchored = true
			Hilfen.stelle(f.model, f.wurzel, f.fuss, Hilfen.boden(p), p.CFrame.LookVector)
			f.wurzel.Anchored = war
		end
	end

	aktionen.gehe = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local punkte: { BasePart } = {}
		for _, n in (if type(s.punkte) == "table" then s.punkte else { s.punkt }) do
			local p = Hilfen.marker(szene, n)
			if p then
				table.insert(punkte, p)
			end
		end
		local letzter = punkte[#punkte]
		if letzter == nil then
			return
		end
		if sofort then
			Hilfen.stelle(f.model, f.wurzel, f.fuss, Hilfen.boden(letzter), letzter.CFrame.LookVector)
			return
		end
		if f.unterwegs then
			hinweis(f.name .. " ist noch unterwegs – zwei gehe-Schritte überschneiden sich.")
		end
		f.unterwegs = true
		local tempo = s.tempo or 8
		local spur = spurFuer(f, s.anim or "Gehen")
		if s.mischen ~= true then
			stoppeAktionen(f, 0.25, spur)
		end
		if spur then
			spur.Looped = true
			spur.Priority = Enum.AnimationPriority.Movement
			spur:Play(0.25, 1, s.animtempo or math.clamp(tempo / 12, 0.5, 1.5))
		end
		if s.art == "gleiten" then
			-- verankert und gleichmäßig: exaktes Timing, keine Physik
			for _, p in punkte do
				local von = f.wurzel.Position
				local ziel = Hilfen.boden(p) + Vector3.new(0, f.fuss, 0)
				local weg = ziel - von
				local dauer = Vector3.new(weg.X, 0, weg.Z).Magnitude / tempo
				local blick = Hilfen.flach(weg, f.wurzel.CFrame.LookVector)
				local t0 = os.clock()
				repeat
					local a = if dauer > 0 then math.min((os.clock() - t0) / dauer, 1) else 1
					local pos = von:Lerp(ziel, a)
					f.model:PivotTo(CFrame.lookAt(pos, pos + blick) * f.versatz)
					if a < 1 then
						RunService.Heartbeat:Wait()
					end
				until a >= 1
			end
		else
			-- Humanoid:MoveTo – natürliche Schritte; braucht Boden unter den Füßen
			f.wurzel.Anchored = false
			pcall(function()
				f.wurzel:SetNetworkOwner(nil)
			end)
			f.hum.WalkSpeed = tempo
			for _, p in punkte do
				local ziel = Hilfen.boden(p)
				local rest = Vector3.new(ziel.X - f.wurzel.Position.X, 0, ziel.Z - f.wurzel.Position.Z).Magnitude
				local bisSpaetestens = os.clock() + rest / tempo + 2
				local erreicht = false
				while not erreicht and os.clock() < bisSpaetestens do
					f.hum:MoveTo(ziel)
					local fertig = false
					local verbindung = f.hum.MoveToFinished:Connect(function(ok)
						fertig = true
						erreicht = ok
					end)
					local bis = math.min(bisSpaetestens, os.clock() + 6) -- MoveTo gibt nach 8 s auf
					while not fertig and os.clock() < bis do
						RunService.Heartbeat:Wait()
					end
					verbindung:Disconnect()
				end
				if not erreicht then
					hinweis(string.format("%s hat %s nicht rechtzeitig erreicht – wird hingestellt.", f.name, p.Name))
					f.wurzel.Anchored = true
					Hilfen.stelle(f.model, f.wurzel, f.fuss, ziel, f.wurzel.CFrame.LookVector)
					f.wurzel.Anchored = false
				end
			end
			f.wurzel.Anchored = true
		end
		if spur then
			spur:Stop(0.25)
		end
		if s.ausrichten ~= false then
			drehe(f, letzter.CFrame.LookVector, 0.35)
		end
		f.unterwegs = false
	end

	aktionen.animation = function(s, sofort)
		local f = figuren[s.figur]
		local spur = f and spurFuer(f, s.anim)
		if spur == nil then
			return
		end
		local blend = if sofort then 0 else (s.ueberblend or 0.2)
		if s.mischen ~= true and f then
			stoppeAktionen(f, blend, spur)
		end
		spur.Looped = s.schleife == true
		spur.Priority = Enum.AnimationPriority.Action
		spur:Play(blend, 1, s.tempo or 1)
		if s.halten and not spur.Looped then
			task.spawn(function() -- kurz vor dem Ende anhalten: letzte Pose bleibt stehen
				while spur.IsPlaying and (spur.Length <= 0 or spur.TimePosition < spur.Length - 0.08) do
					RunService.Heartbeat:Wait()
				end
				if spur.IsPlaying then
					spur:AdjustSpeed(0)
				end
			end)
		end
		if s.dauer then
			task.delay(s.dauer, function()
				if spur.IsPlaying then
					spur:Stop(s.ueberblend or 0.2)
				end
			end)
		end
	end

	aktionen.stopp = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local blend = if sofort then 0 else (s.ueberblend or 0.2)
		if s.anim ~= nil then
			local spur = spurFuer(f, s.anim)
			if spur then
				spur:Stop(blend)
			end
		else
			stoppeAktionen(f, blend, nil)
		end
	end

	aktionen.schaue = function(s, sofort)
		local f = figuren[s.figur]
		if f == nil then
			return
		end
		local andere = figuren[s.ziel]
		local p = Hilfen.marker(szene, s.ziel)
		local zielPos = if andere then andere.wurzel.Position elseif p then p.Position else nil
		if zielPos == nil then
			return
		end
		if f.unterwegs then
			hinweis(f.name .. " ist unterwegs – schaue wird übersprungen.")
			return
		end
		drehe(f, zielPos - f.wurzel.Position, if sofort then 0 else (s.dauer or 0.35))
	end

	local function ausfuehren(e: any, sofort: boolean)
		local aktion = aktionen[e.s.was]
		if aktion == nil then
			return
		end
		local ok, err = pcall(aktion, e.s, sofort)
		if not ok then
			hinweis(string.format("Schritt %s bei t = %.2f ging schief: %s", e.s.was, e.t, tostring(err)))
		end
	end

	-- 6) Auf die Kamera warten, Anfangszustand, Start ------------------------------------
	workspace:SetAttribute("RegieStatus", "wartet auf Kamera")
	local bisKamera = os.clock() + 30
	while not kameraBereit and os.clock() < bisKamera do
		task.wait(0.05)
	end
	if not kameraBereit then
		hinweis("Keine Kamera gemeldet (mit Play starten, nicht mit Run) – die Szene startet trotzdem.")
	end
	for _, e in plan.vorher do
		if e.seite == "server" then
			ausfuehren(e, true)
		end
	end

	-- Uhr der Szene: t = Sekunden nach der Startklappe. Testmodus: Workspace-Attribut "TestHalt"
	-- (Zahl) hält die Uhr bei dieser Zeit an; ein größerer Wert lässt sie bis dorthin weiterlaufen,
	-- TestHalt = nil bis zum Ende. Die Kamera rechnet mit SzenenStart/SzenenPause genauso.
	local uhrStart = workspace:GetServerTimeNow() + VORLAUF -- Serverzeit von t = 0
	local uhrPause: number? = nil -- angehaltene Szenenzeit
	local test = false
	local function jetzt(): number
		return uhrPause or (workspace:GetServerTimeNow() - uhrStart)
	end
	workspace:SetAttribute("SzenenPause", nil)
	workspace:SetAttribute("SzenenStart", uhrStart)
	workspace:SetAttribute("RegieStatus", "läuft")
	log(string.format("Szene %s: t = 0 in %.1f s, Endklappe bei t = %.2f s (%d Schritte).", nnn, VORLAUF, plan.ende, #plan.schritte))

	local uhr = RunService.Heartbeat:Connect(function()
		local halt = tonumber(workspace:GetAttribute("TestHalt"))
		if (halt or workspace:GetAttribute("TestLinien") == true) and not test then
			test = true
			hinweis("TESTMODUS (TestHalt/TestLinien) – so eine Aufnahme nicht verwenden.")
		end
		local pause = uhrPause
		if pause == nil then
			local t = jetzt()
			if halt and t >= halt then
				pause = if t - halt < 0.25 then halt else t
				uhrPause = pause
				workspace:SetAttribute("SzenenPause", pause)
				workspace:SetAttribute("RegieStatus", "Testhalt")
				log(string.format("TESTHALT bei t = %.2f s (weiter: TestHalt größer setzen oder entfernen)", pause))
			end
		elseif halt == nil or halt > pause then
			uhrStart = workspace:GetServerTimeNow() - pause
			uhrPause = nil
			workspace:SetAttribute("SzenenStart", uhrStart) -- zuerst den neuen Start, dann die Pause lösen
			workspace:SetAttribute("SzenenPause", nil)
			workspace:SetAttribute("RegieStatus", "läuft")
		end
	end)

	for _, e in plan.schritte do
		if e.seite ~= "server" then
			continue
		end
		while jetzt() < e.t do
			RunService.Heartbeat:Wait()
		end
		task.spawn(ausfuehren, e, false)
	end
	while jetzt() < plan.ende + Drehbuch.ENDKLAPPE do
		RunService.Heartbeat:Wait()
	end
	uhr:Disconnect()
	workspace:SetAttribute("RegieStatus", if test then "Testende" else "fertig")
	log("Szene " .. nnn .. (if test then " – Testlauf beendet." else " fertig."))
	return
end

local ok, err = pcall(hauptteil)
if not ok then
	abbruch("Regie-Skript: " .. tostring(err))
end
