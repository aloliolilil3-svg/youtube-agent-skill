-- ReplicatedStorage.Baukasten.Licht (ModuleScript) – Baukasten 1.0
-- Licht-Voreinstellungen für die Szenen. Startwerte – nach dem ersten Screenshot mit
-- "lichtwerte" im Drehbuch feinjustieren. Nie magenta/pink einfärben (TintColor)!
-- Alles hier ändert Lighting nur im Testlauf (Play) – die Datei bleibt unverändert.
local Lighting = game:GetService("Lighting")
local TweenService = game:GetService("TweenService")

local Licht = {}

local function grau(n: number): Color3
	return Color3.fromRGB(n, n, n)
end

-- Je Voreinstellung: Lighting-Eigenschaften und "farbe" = ColorCorrectionEffect "Regie_Farbe"
Licht.VOREINSTELLUNGEN = {
	Neutral = {
		ClockTime = 14, Brightness = 2, Ambient = grau(70), OutdoorAmbient = grau(128),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0, Saturation = 0, TintColor = grau(255) },
	},
	Tag = { -- draußen, Mittag, freundlich
		ClockTime = 13.5, Brightness = 3, Ambient = Color3.fromRGB(95, 95, 100), OutdoorAmbient = Color3.fromRGB(140, 140, 145),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = 0.1, TintColor = grau(255) },
	},
	Abend = { -- goldene Stunde, warm
		ClockTime = 17.4, Brightness = 2.2, Ambient = Color3.fromRGB(100, 85, 75), OutdoorAmbient = Color3.fromRGB(150, 125, 105),
		ExposureCompensation = 0.1, EnvironmentDiffuseScale = 1, EnvironmentSpecularScale = 1,
		FogEnd = 100000, ColorShift_Top = Color3.fromRGB(60, 35, 10), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.08, Saturation = 0.12, TintColor = Color3.fromRGB(255, 238, 220) },
	},
	Nacht = { -- dunkelblau, Lampen (PointLight/SpotLight) setzen die Akzente
		ClockTime = 22, Brightness = 0.6, Ambient = Color3.fromRGB(45, 50, 75), OutdoorAmbient = Color3.fromRGB(60, 70, 105),
		ExposureCompensation = 0.4, EnvironmentDiffuseScale = 0.6, EnvironmentSpecularScale = 0.6,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.1, Saturation = -0.1, TintColor = Color3.fromRGB(220, 228, 255) },
	},
	Innen = { -- Räume, Aufzug, Zimmer: gleichmäßig hell, Lampen im Set
		ClockTime = 12, Brightness = 1.5, Ambient = Color3.fromRGB(120, 120, 125), OutdoorAmbient = Color3.fromRGB(120, 120, 125),
		ExposureCompensation = 0.1, EnvironmentDiffuseScale = 0.6, EnvironmentSpecularScale = 0.6,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = 0.05, TintColor = grau(255) },
	},
	Trueb = { -- bedeckt, traurige oder einsame Momente
		ClockTime = 12.5, Brightness = 1.2, Ambient = Color3.fromRGB(95, 98, 105), OutdoorAmbient = Color3.fromRGB(120, 125, 135),
		ExposureCompensation = 0, EnvironmentDiffuseScale = 0.8, EnvironmentSpecularScale = 0.5,
		FogEnd = 100000, ColorShift_Top = grau(0), ColorShift_Bottom = grau(0),
		farbe = { Brightness = 0, Contrast = 0.05, Saturation = -0.35, TintColor = Color3.fromRGB(228, 234, 245) },
	},
}

-- Effekte in Lighting, die lichtwerte/werte mit einer Untertabelle einstellen, z. B.
-- Atmosphere = { Density = 0.3, Haze = 1 }, Bloom = { Intensity = 0.8 }, Farbe = { Saturation = 0.15 }.
-- Farbe ist die Farbkorrektur „Regie_Farbe“ (ColorCorrectionEffect) der Voreinstellung.
Licht.EFFEKTE = { Atmosphere = "Atmosphere", Bloom = "BloomEffect", SunRays = "SunRaysEffect", Farbe = "ColorCorrectionEffect" }

-- Wert passend machen: {r, g, b} (0–255) wird Color3, wenn die Eigenschaft eine Farbe ist
local function passend(v: any, jetzt: any): any
	if typeof(jetzt) == "Color3" and type(v) == "table" and type(v[1]) == "number" and type(v[2]) == "number"
		and type(v[3]) == "number" then
		return Color3.fromRGB(v[1], v[2], v[3])
	end
	return v
end

-- Effekt-Objekt holen; fehlt es, legt der Testlauf eins an
local function effekt(schluessel: string): Instance
	local klasse = Licht.EFFEKTE[schluessel]
	local e: Instance? = if schluessel == "Farbe" then Lighting:FindFirstChild("Regie_Farbe") else Lighting:FindFirstChildOfClass(klasse)
	if e and e:IsA(klasse) then
		return e
	end
	local neu = Instance.new(klasse)
	neu.Name = if schluessel == "Farbe" then "Regie_Farbe" else "Regie_" .. schluessel
	neu.Parent = Lighting
	return neu
end

-- Werte an einem Objekt setzen (dauer > 0 = weich überblenden); was nicht geht, nur melden
local function anwenden(ziel: Instance, werte: { [string]: any }, d: number)
	for k, v in werte do
		local ok, err = pcall(function()
			local w = passend(v, (ziel :: any)[k])
			if d > 0 then
				TweenService:Create(ziel, TweenInfo.new(d, Enum.EasingStyle.Sine), { [k] = w }):Play()
			else
				(ziel :: any)[k] = w
			end
		end)
		if not ok then
			warn("[Licht] " .. tostring(k) .. " lässt sich nicht setzen: " .. tostring(err))
		end
	end
end

-- Voreinstellung anwenden. extra = einzelne Werte, die überschrieben werden (z. B. { ClockTime = 18,
-- Atmosphere = { Density = 0.3 } }), dauer > 0 = weich überblenden.
-- name = nil: keine Voreinstellung, nur die Werte aus extra ändern (alles andere bleibt).
function Licht.setze(name: string?, extra: { [string]: any }?, dauer: number?)
	local d = dauer or 0
	local werte: { [string]: any } = {}
	local effekte: { [string]: { [string]: any } } = {}
	if name ~= nil then
		local p = Licht.VOREINSTELLUNGEN[name] or Licht.VOREINSTELLUNGEN.Neutral
		for k, v in p do
			if k == "farbe" then
				effekte.Farbe = table.clone(v)
			else
				werte[k] = v
			end
		end
	end
	for k, v in extra or {} do
		if Licht.EFFEKTE[k] and type(v) == "table" then
			local liste = effekte[k] or {}
			for k2, v2 in v do
				liste[k2] = v2
			end
			effekte[k] = liste
		else
			werte[k] = v
		end
	end
	anwenden(Lighting, werte, d)
	for k, liste in effekte do
		local e = effekt(k)
		anwenden(e, liste, d)
		if e:IsA("PostEffect") and liste.Enabled == nil then
			e.Enabled = true
		end
	end
end

-- lichtwerte/werte prüfen: gibt es die Eigenschaften, passen die Typen? Rückgabe: Liste von Fehlertexten.
function Licht.pruefe(werte: any): { string }
	local fehler: { string } = {}
	if type(werte) ~= "table" then
		return fehler
	end
	local function teste(ziel: Instance, vorne: string, k: any, v: any)
		local ok, jetzt = pcall(function()
			return (ziel :: any)[k]
		end)
		if not ok or jetzt == nil or typeof(jetzt) == "Instance" or type(jetzt) == "function" then
			table.insert(fehler, vorne .. tostring(k) .. " gibt es nicht (Schreibweise wie in Studio, z. B. ClockTime).")
		elseif typeof(passend(v, jetzt)) ~= typeof(jetzt) then
			table.insert(fehler, vorne .. tostring(k) .. " braucht " .. (if typeof(jetzt) == "Color3" then "eine Farbe {r, g, b}" else typeof(jetzt)) .. ".")
		end
	end
	for k, v in werte do
		local klasse = Licht.EFFEKTE[k]
		if klasse == nil then
			teste(Lighting, "", k, v)
		elseif type(v) ~= "table" then
			table.insert(fehler, tostring(k) .. " braucht eine Tabelle, z. B. " .. tostring(k) .. " = { … }.")
		else
			local probe = Instance.new(klasse)
			for k2, v2 in v do
				teste(probe, tostring(k) .. ".", k2, v2)
			end
			probe:Destroy()
		end
	end
	return fehler
end

return Licht
