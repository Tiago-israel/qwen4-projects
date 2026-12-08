import { DEFAULT_CITY_ID, type City, type FavoriteCity } from "../types/city"
import type { TemperatureUnit } from "../types/weather"

const KEY_PREFIX = "clima-agora:"
const FAVORITES_KEY = `${KEY_PREFIX}favorites`
const TEMPERATURE_UNIT_KEY = `${KEY_PREFIX}temperature-unit`
const LAST_CITY_KEY = `${KEY_PREFIX}last-city`

// Cópia em memória usada quando o localStorage está indisponível ou é bloqueado.
const memoryStore = new Map<string, string>()

let localStorageUsable: boolean | null = null

function canUseLocalStorage(): boolean {
  if (localStorageUsable !== null) return localStorageUsable
  try {
    const probeKey = `${KEY_PREFIX}probe`
    window.localStorage.setItem(probeKey, "1")
    window.localStorage.removeItem(probeKey)
    localStorageUsable = true
  } catch {
    localStorageUsable = false
  }
  return localStorageUsable
}

function readValue(key: string): string | null {
  if (canUseLocalStorage()) {
    try {
      return window.localStorage.getItem(key)
    } catch {
      // Continua para o fallback em memória.
    }
  }
  return memoryStore.get(key) ?? null
}

function writeValue(key: string, value: string): void {
  memoryStore.set(key, value)
  if (!canUseLocalStorage()) return
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Mantém apenas a cópia em memória.
  }
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined
}

export function isCity(value: unknown): value is City {
  if (typeof value !== "object" || value === null) return false
  const candidate = value as Record<string, unknown>
  return (
    isFiniteNumber(candidate.id) &&
    typeof candidate.name === "string" &&
    candidate.name.trim().length > 0 &&
    isFiniteNumber(candidate.latitude) &&
    isFiniteNumber(candidate.longitude) &&
    (candidate.admin1 === undefined || typeof candidate.admin1 === "string") &&
    (candidate.country === undefined || typeof candidate.country === "string")
  )
}

export function loadFavorites(): FavoriteCity[] {
  const raw = readValue(FAVORITES_KEY)
  if (raw === null) return []
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const seenIds = new Set<number>()
    const favorites: FavoriteCity[] = []
    for (const item of parsed) {
      if (!isCity(item) || item.id === DEFAULT_CITY_ID || seenIds.has(item.id)) continue
      seenIds.add(item.id)
      favorites.push({
        id: item.id,
        name: item.name.trim(),
        admin1: optionalString(item.admin1),
        country: optionalString(item.country),
        latitude: item.latitude,
        longitude: item.longitude,
      })
    }
    return favorites
  } catch {
    return []
  }
}

export function saveFavorites(favorites: FavoriteCity[]): void {
  writeValue(FAVORITES_KEY, JSON.stringify(favorites))
}

export function loadTemperatureUnit(): TemperatureUnit {
  const raw = readValue(TEMPERATURE_UNIT_KEY)
  return raw === "fahrenheit" || raw === "celsius" ? raw : "celsius"
}

export function saveTemperatureUnit(unit: TemperatureUnit): void {
  writeValue(TEMPERATURE_UNIT_KEY, unit)
}

export function loadLastCity(): City | null {
  const raw = readValue(LAST_CITY_KEY)
  if (raw === null) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return isCity(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveLastCity(city: City): void {
  writeValue(LAST_CITY_KEY, JSON.stringify(city))
}