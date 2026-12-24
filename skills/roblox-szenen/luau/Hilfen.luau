-- ReplicatedStorage.Baukasten.Hilfen (ModuleScript) – Baukasten 1.0
-- Gemeinsame Helfer für Regie (Server), Kamera (Client) und Werkzeug (Bearbeiten-Modus).
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local KeyframeSequenceProvider = game:GetService("KeyframeSequenceProvider")

local Hilfen = {}

Hilfen.VERSION = "1.0"
-- Klappen-Farbe: exakt RGB(255, 0, 255). Nie ändern – die Schnitt-Pipeline sucht genau diese Farbe.
Hilfen.MAGENTA = Color3.fromRGB(255, 0, 255)

-- 6, "6", "006" -> "006"; nil, wenn es keine ganze Zahl von 0 bis 999 ist
function Hilfen.nummer(wert: any): string?
	local n = tonumber(wert)
	if n == nil or n < 0 or n > 999 or n % 1 ~= 0 then
		return nil
	end
	return string.format("%03d", n)
end

-- Ursprung einer Szene: X = Nummer × 1000, Y = 0, Z = 0 (001 -> X = 1000, 006 -> X = 6000)
function Hilfen.ursprung(nr: any): CFrame
	return CFrame.new((tonumber(nr) or 0) * 1000, 0, 0)
end

-- Pfad wie "Figuren.MAX.Head" relativ zu wurzel auflösen. Namen dürfen keine Punkte enthalten.
function Hilfen.finde(wurzel: Instance?, pfad: string): Instance?
	local obj = wurzel
	for teil in string.gmatch(pfad, "[^%.]+") do
		if obj == nil then
			return nil
		end
		obj = obj:FindFirstChild(teil)
	end
	return obj
end

-- Marker finden: Namen mit "P_" liegen in Punkte, alle anderen (K01 …) in Kameras
function Hilfen.marker(szene: Instance?, name: any): BasePart?
	if szene == nil or type(name) ~= "string" then
		return nil
	end
	local ordner = szene:FindFirstChild(if string.sub(name, 1, 2) == "P_" then "Punkte" else "Kameras")
	local teil = ordner and ordner:FindFirstChild(name)
	if teil and teil:IsA("BasePart") then
		return teil
	end
	return nil
end

-- Figur (Model) aus dem Ordner Figuren der Szene
function Hilfen.figur(szene: Instance?, name: any): Model?
	if szene == nil or type(name) ~= "string" then
		return nil
	end
	local ordner = szene:FindFirstChild("Figuren")
	local m = ordner and ordner:FindFirstChild(name)
	if m and m:IsA("Model") then
		return m
	end
	return nil
end

-- Wurzelteil einer Figur
function Hilfen.wurzel(m: Model): BasePart?
	local w = m:FindFirstChild("HumanoidRootPart") or m.PrimaryPart
	if w and w:IsA("BasePart") then
		return w
	end
	return nil
end

-- Farbe aus {r, g, b} (0–255) oder Color3; sonst standard
function Hilfen.farbe(wert: any, standard: Color3?): Color3?
	if typeof(wert) == "Color3" then
		return wert
	end
	if type(wert) == "table" and type(wert[1]) == "number" and type(wert[2]) == "number" and type(wert[3]) == "number" then
		return Color3.fromRGB(wert[1], wert[2], wert[3])
	end
	return standard
end

-- "klappe": so magenta, dass die Pipeline es für eine Klappe halten kann (R > 180, G < 90, B > 180)
-- "aehnlich": pink-lila – als große Fläche vermeiden; nil: unbedenklich
function Hilfen.magenta(c: Color3): string?
	if c.R > 180 / 255 and c.G < 90 / 255 and c.B > 180 / 255 then
		return "klappe"
	end
	local h, s, v = c:ToHSV()
	if s > 0.45 and v > 0.4 and h > 0.75 and h < 0.95 then
		return "aehnlich"
	end
	return nil
end

-- Easing aus Text ("Sine", "Quad", "Linear" … / "InOut", "In", "Out"); Standard Sine + InOut
function Hilfen.easing(stil: any, richtung: any): (Enum.EasingStyle, Enum.EasingDirection)
	local s, r = Enum.EasingStyle.Sine, Enum.EasingDirection.InOut
	if type(stil) == "string" then
		local ok, wert = pcall(function()
			return (Enum.EasingStyle :: any)[stil]
		end)
		if ok and wert then
			s = wert
		end
	end
	if type(richtung) == "string" then
		local ok, wert = pcall(function()
			return (Enum.EasingDirection :: any)[richtung]
		end)
		if ok and wert then
			r = wert
		end
	end
	return s, r
end

-- Zahl als Text: "%d" (Standard), "mm:ss", "hh:mm:ss" oder ein string.format-Muster wie "%d Jahre"
function Hilfen.zahlText(wert: number, format: string?): string
	local f = format or "%d"
	if f == "mm:ss" or f == "hh:mm:ss" then
		local s = math.max(0, math.floor(wert + 0.5))
		if f == "mm:ss" then
			return string.format("%02d:%02d", s // 60, s % 60)
		end
		return string.format("%02d:%02d:%02d", s // 3600, (s // 60) % 60, s % 60)
	end
	local zahl = if string.find(f, "%%[-+ #0]*%d*d") then math.floor(wert + 0.5) else wert
	local ok, text = pcall(string.format, f, zahl)
	if ok then
		return text
	end
	return tostring(zahl)
end

-- Text-Objekt (TextLabel/TextButton/TextBox): das Objekt selbst oder das erste darin
function Hilfen.textObjekt(obj: Instance?): any
	if obj == nil then
		return nil
	end
	if obj:IsA("TextLabel") or obj:IsA("TextButton") or obj:IsA("TextBox") then
		return obj
	end
	for _, d in obj:GetDescendants() do
		if d:IsA("TextLabel") or d:IsA("TextButton") or d:IsA("TextBox") then
			return d
		end
	end
	return nil
end

-- Animation holen. ref ist eins von:
--   Name eines Eintrags in ReplicatedStorage.Baukasten.Animationen (Animation, KeyframeSequence/
--   CurveAnimation oder StringValue/IntValue/NumberValue mit der ID), eine solche Instanz,
--   eine Asset-ID als Zahl oder ein Text wie "rbxassetid://123".
-- Rückgabe: Animation (oder nil und ein Grund)
local animCache: { [any]: Animation } = {}

function Hilfen.animation(ref: any): (Animation?, string?)
	if ref == nil then
		return nil, "keine Animation angegeben"
	end
	local fertig = animCache[ref]
	if fertig then
		return fertig, nil
	end
	local quelle: any = ref
	if type(ref) == "string" and not string.find(ref, "://", 1, true) and tonumber(ref) == nil then
		local baukasten = ReplicatedStorage:FindFirstChild("Baukasten")
		local ordner = baukasten and baukasten:FindFirstChild("Animationen")
		quelle = ordner and ordner:FindFirstChild(ref)
		if quelle == nil then
			return nil, "Animation „" .. ref .. "“ fehlt in ReplicatedStorage.Baukasten.Animationen"
		end
	end
	if typeof(quelle) == "Instance" and quelle:IsA("ValueBase") then
		quelle = (quelle :: any).Value
	end
	local id: string? = nil
	if typeof(quelle) == "Instance" then
		if quelle:IsA("Animation") then
			animCache[ref] = quelle
			return quelle, nil
		elseif quelle:IsA("AnimationClip") then
			-- KeyframeSequence/CurveAnimation: temporäre ID, nur in Studio gültig – reicht für Tests und Aufnahmen
			local ok, temp = pcall(function()
				return KeyframeSequenceProvider:RegisterKeyframeSequence(quelle)
			end)
			if not ok then
				return nil, "Animation „" .. quelle.Name .. "“ (" .. quelle.ClassName .. ") ließ sich nicht registrieren: " .. tostring(temp)
			end
			id = temp
		else
			return nil, "„" .. quelle:GetFullName() .. "“ ist keine Animation"
		end
	elseif type(quelle) == "number" then
		id = string.format("rbxassetid://%d", math.floor(quelle))
	elseif type(quelle) == "string" then
		id = if tonumber(quelle) then "rbxassetid://" .. quelle else quelle
	end
	if id == nil or id == "" then
		return nil, "Animation nicht lesbar: " .. tostring(ref)
	end
	local anim = Instance.new("Animation")
	anim.Name = if typeof(ref) == "Instance" then ref.Name else tostring(ref)
	anim.AnimationId = id
	animCache[ref] = anim
	return anim, nil
end

-- Waagerechte Richtung (Y = 0) als Einheitsvektor; ersatz, wenn sie zu kurz ist
function Hilfen.flach(v: Vector3, ersatz: Vector3?): Vector3
	local f = Vector3.new(v.X, 0, v.Z)
	if f.Magnitude < 1e-3 then
		return ersatz or Vector3.new(0, 0, -1)
	end
	return f.Unit
end

-- Bodenpunkt eines P_-Punkts: Unterkante des flach liegenden Teils
function Hilfen.boden(punkt: BasePart): Vector3
	return punkt.Position - Vector3.new(0, punkt.Size.Y / 2, 0)
end

-- Höhe von der Fußsohle bis zur Mitte des Wurzelteils (im Ruhezustand messen)
function Hilfen.fussHoehe(m: Model, wurzel: BasePart): number
	local cf, groesse = m:GetBoundingBox()
	return wurzel.Position.Y - (cf.Position.Y - groesse.Y / 2)
end

-- Figur hinstellen: Füße auf boden, Blick waagerecht in richtung
function Hilfen.stelle(m: Model, wurzel: BasePart, fuss: number, boden: Vector3, richtung: Vector3)
	local pos = boden + Vector3.new(0, fuss, 0)
	local versatz = wurzel.CFrame:ToObjectSpace(m:GetPivot())
	m:PivotTo(CFrame.lookAt(pos, pos + Hilfen.flach(richtung)) * versatz)
end

return Hilfen
