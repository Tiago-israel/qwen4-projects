import type {
  CurrentConditions,
  DailyEntry,
  Forecast,
  HourlyEntry,
  TemperatureUnit,
} from "../types/weather"

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast"

export interface ForecastRequest {
  latitude: number
  longitude: number
  temperatureUnit: TemperatureUnit
  signal?: AbortSignal
}

interface RawForecast {
  timezone?: unknown
  current?: unknown
  hourly?: unknown
  daily?: unknown
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : null
}

function asNumberOrNull(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null
}

function asStringOrNull(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null
}

function asUnknownArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : []
}

function valueAt(array: unknown[], index: number): unknown {
  return index < array.length ? array[index] : undefined
}

function parseCurrent(raw: unknown): CurrentConditions | null {
  const record = asRecord(raw)
  if (!record) return null
  const time = asStringOrNull(record.time)
  if (!time) return null
  return {
    time,
    temperature: asNumberOrNull(record.temperature_2m),
    relativeHumidity: asNumberOrNull(record.relative_humidity_2m),
    apparentTemperature: asNumberOrNull(record.apparent_temperature),
    precipitation: asNumberOrNull(record.precipitation),
    weatherCode: asNumberOrNull(record.weather_code),
    windSpeed: asNumberOrNull(record.wind_speed_10m),
    isDay: typeof record.is_day === "number" ? record.is_day !== 0 : null,
  }
}

function parseHourly(raw: unknown): HourlyEntry[] {
  const record = asRecord(raw)
  if (!record) return []
  const times = asUnknownArray(record.time)
  const temperatures = asUnknownArray(record.temperature_2m)
  const probabilities = asUnknownArray(record.precipitation_probability)
  const codes = asUnknownArray(record.weather_code)
  const entries: HourlyEntry[] = []
  times.forEach((rawTime, index) => {
    if (typeof rawTime !== "string" || rawTime.length === 0) return
    entries.push({
      time: rawTime,
      temperature: asNumberOrNull(valueAt(temperatures, index)),
      precipitationProbability: asNumberOrNull(valueAt(probabilities, index)),
      weatherCode: asNumberOrNull(valueAt(codes, index)),
    })
  })
  return entries
}

function parseDaily(raw: unknown): DailyEntry[] {
  const record = asRecord(raw)
  if (!record) return []
  const times = asUnknownArray(record.time)
  const codes = asUnknownArray(record.weather_code)
  const maxTemperatures = asUnknownArray(record.temperature_2m_max)
  const minTemperatures = asUnknownArray(record.temperature_2m_min)
  const probabilities = asUnknownArray(record.precipitation_probability_max)
  const sunrises = asUnknownArray(record.sunrise)
  const sunsets = asUnknownArray(record.sunset)
  const entries: DailyEntry[] = []
  times.forEach((rawTime, index) => {
    if (typeof rawTime !== "string" || rawTime.length === 0) return
    entries.push({
      date: rawTime,
      weatherCode: asNumberOrNull(valueAt(codes, index)),
      temperatureMax: asNumberOrNull(valueAt(maxTemperatures, index)),
      temperatureMin: asNumberOrNull(valueAt(minTemperatures, index)),
      precipitationProbabilityMax: asNumberOrNull(valueAt(probabilities, index)),
      sunrise: asStringOrNull(valueAt(sunrises, index)),
      sunset: asStringOrNull(valueAt(sunsets, index)),
    })
  })
  return entries
}

export async function fetchForecast(request: ForecastRequest): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(request.latitude),
    longitude: String(request.longitude),
    timezone: "auto",
    forecast_days: "7",
    temperature_unit: request.temperatureUnit,
    wind_speed_unit: "kmh",
    precipitation_unit: "mm",
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day",
    hourly: "temperature_2m,precipitation_probability,weather_code",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset",
  })
  const response = await fetch(`${FORECAST_URL}?${params.toString()}`, { signal: request.signal })
  if (!response.ok) {
    throw new Error(`A consulta da previsão falhou (HTTP ${response.status}).`)
  }
  const data = (await response.json()) as RawForecast
  return {
    timezone: asStringOrNull(data.timezone),
    current: parseCurrent(data.current),
    hourly: parseHourly(data.hourly),
    daily: parseDaily(data.daily),
  }
}

// Filtra as horas a partir do horário local atual da cidade e limita ao total pedido.
export function selectUpcomingHours(forecast: Forecast, limit = 24): HourlyEntry[] {
  const reference = forecast.current?.time
  if (!reference) return forecast.hourly.slice(0, limit)
  return forecast.hourly.filter((entry) => entry.time >= reference).slice(0, limit)
}