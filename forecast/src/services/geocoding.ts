import { DEFAULT_CITY, type City } from "../types/city"

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"

interface RawGeocodingResult {
  id?: unknown
  name?: unknown
  latitude?: unknown
  longitude?: unknown
  country?: unknown
  admin1?: unknown
}

interface RawGeocodingResponse {
  results?: unknown
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value)
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined
}

function toCity(raw: RawGeocodingResult): City | null {
  if (!isFiniteNumber(raw.id)) return null
  const name = optionalString(raw.name)
  if (!name || !isFiniteNumber(raw.latitude) || !isFiniteNumber(raw.longitude)) return null
  return {
    id: raw.id,
    name,
    admin1: optionalString(raw.admin1),
    country: optionalString(raw.country),
    latitude: raw.latitude,
    longitude: raw.longitude,
  }
}

export async function searchCities(term: string, signal?: AbortSignal): Promise<City[]> {
  const params = new URLSearchParams({
    name: term,
    count: "10",
    language: "pt",
    format: "json",
  })
  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`, { signal })
  if (!response.ok) {
    throw new Error(`A busca de cidades falhou (HTTP ${response.status}).`)
  }
  const data = (await response.json()) as RawGeocodingResponse
  const rawResults = Array.isArray(data.results) ? (data.results as RawGeocodingResult[]) : []
  const seenIds = new Set<number>()
  return rawResults.map(toCity).filter((city): city is City => {
    if (city === null || seenIds.has(city.id)) return false
    seenIds.add(city.id)
    return true
  })
}

const DEFAULT_CITY_NAME = "Juiz de Fora"
const DEFAULT_CITY_REGION = "Minas Gerais"
const COORDINATE_TOLERANCE = 0.05

function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
}

export async function resolveDefaultCity(signal?: AbortSignal): Promise<City> {
  const cities = await searchCities(DEFAULT_CITY_NAME, signal)
  const targetName = normalizeName(DEFAULT_CITY_NAME)
  const targetRegion = normalizeName(DEFAULT_CITY_REGION)
  const match = cities.find((city) => {
    const nameMatches = normalizeName(city.name) === targetName
    const regionMatches = city.admin1 !== undefined && normalizeName(city.admin1) === targetRegion
    const coordinatesClose =
      Math.abs(city.latitude - DEFAULT_CITY.latitude) <= COORDINATE_TOLERANCE &&
      Math.abs(city.longitude - DEFAULT_CITY.longitude) <= COORDINATE_TOLERANCE
    return nameMatches && regionMatches && coordinatesClose
  })
  if (!match) {
    throw new Error("Não foi possível confirmar a cidade padrão. Tente novamente.")
  }
  return match
}