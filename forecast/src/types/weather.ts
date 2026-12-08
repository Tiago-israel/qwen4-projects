export type TemperatureUnit = "celsius" | "fahrenheit"

export interface CurrentConditions {
  time: string
  temperature: number | null
  relativeHumidity: number | null
  apparentTemperature: number | null
  precipitation: number | null
  weatherCode: number | null
  windSpeed: number | null
  isDay: boolean | null
}

export interface HourlyEntry {
  time: string
  temperature: number | null
  precipitationProbability: number | null
  weatherCode: number | null
}

export interface DailyEntry {
  date: string
  weatherCode: number | null
  temperatureMax: number | null
  temperatureMin: number | null
  precipitationProbabilityMax: number | null
  sunrise: string | null
  sunset: string | null
}

export interface Forecast {
  timezone: string | null
  current: CurrentConditions | null
  hourly: HourlyEntry[]
  daily: DailyEntry[]
}