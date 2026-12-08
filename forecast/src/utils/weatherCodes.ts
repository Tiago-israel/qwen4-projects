import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudHail,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudSun,
  Moon,
  MoonStar,
  Snowflake,
  Sun,
  type LucideIcon,
} from "lucide-react"

export type WeatherCategory = "ensolarado" | "nublado" | "chuva" | "neve" | "tempestade"

export interface WeatherCondition {
  description: string
  icon: LucideIcon
  category: WeatherCategory
}

interface CodeInfo {
  description: string
  category: WeatherCategory
  dayIcon: LucideIcon
  nightIcon?: LucideIcon
}

const WEATHER_CODES: Readonly<Record<number, CodeInfo>> = {
  0: { description: "Céu limpo", category: "ensolarado", dayIcon: Sun, nightIcon: Moon },
  1: { description: "Predominantemente limpo", category: "ensolarado", dayIcon: Sun, nightIcon: MoonStar },
  2: { description: "Parcialmente nublado", category: "nublado", dayIcon: CloudSun, nightIcon: CloudMoon },
  3: { description: "Nublado", category: "nublado", dayIcon: Cloud, nightIcon: Cloud },
  45: { description: "Nevoeiro", category: "nublado", dayIcon: CloudFog, nightIcon: CloudFog },
  48: { description: "Nevoeiro", category: "nublado", dayIcon: CloudFog, nightIcon: CloudFog },
  51: { description: "Garoa", category: "chuva", dayIcon: CloudDrizzle, nightIcon: CloudDrizzle },
  53: { description: "Garoa", category: "chuva", dayIcon: CloudDrizzle, nightIcon: CloudDrizzle },
  55: { description: "Garoa", category: "chuva", dayIcon: CloudDrizzle, nightIcon: CloudDrizzle },
  56: { description: "Garoa congelante", category: "chuva", dayIcon: CloudDrizzle, nightIcon: CloudDrizzle },
  57: { description: "Garoa congelante", category: "chuva", dayIcon: CloudDrizzle, nightIcon: CloudDrizzle },
  61: { description: "Chuva", category: "chuva", dayIcon: CloudRain, nightIcon: CloudRain },
  63: { description: "Chuva", category: "chuva", dayIcon: CloudRain, nightIcon: CloudRain },
  65: { description: "Chuva", category: "chuva", dayIcon: CloudRainWind, nightIcon: CloudRainWind },
  66: { description: "Chuva congelante", category: "chuva", dayIcon: CloudHail, nightIcon: CloudHail },
  67: { description: "Chuva congelante", category: "chuva", dayIcon: CloudHail, nightIcon: CloudHail },
  71: { description: "Neve", category: "neve", dayIcon: CloudSnow, nightIcon: CloudSnow },
  73: { description: "Neve", category: "neve", dayIcon: CloudSnow, nightIcon: CloudSnow },
  75: { description: "Neve", category: "neve", dayIcon: Snowflake, nightIcon: Snowflake },
  77: { description: "Grãos de neve", category: "neve", dayIcon: Snowflake, nightIcon: Snowflake },
  80: { description: "Pancadas de chuva", category: "chuva", dayIcon: CloudRainWind, nightIcon: CloudRainWind },
  81: { description: "Pancadas de chuva", category: "chuva", dayIcon: CloudRainWind, nightIcon: CloudRainWind },
  82: { description: "Pancadas de chuva", category: "chuva", dayIcon: CloudRainWind, nightIcon: CloudRainWind },
  85: { description: "Pancadas de neve", category: "neve", dayIcon: CloudSnow, nightIcon: CloudSnow },
  86: { description: "Pancadas de neve", category: "neve", dayIcon: CloudSnow, nightIcon: CloudSnow },
  95: { description: "Tempestade", category: "tempestade", dayIcon: CloudLightning, nightIcon: CloudLightning },
  96: {
    description: "Tempestade com granizo",
    category: "tempestade",
    dayIcon: CloudLightning,
    nightIcon: CloudLightning,
  },
  99: {
    description: "Tempestade com granizo",
    category: "tempestade",
    dayIcon: CloudLightning,
    nightIcon: CloudLightning,
  },
}

const UNKNOWN_CONDITION: WeatherCondition = {
  description: "Condição indisponível",
  icon: Cloud,
  category: "nublado",
}

export function getWeatherCondition(
  weatherCode: number | null | undefined,
  isDay?: boolean | null,
): WeatherCondition {
  if (weatherCode === null || weatherCode === undefined) return UNKNOWN_CONDITION
  const info = WEATHER_CODES[weatherCode]
  if (!info) return UNKNOWN_CONDITION
  const icon = isDay === false && info.nightIcon ? info.nightIcon : info.dayIcon
  return { description: info.description, icon, category: info.category }
}