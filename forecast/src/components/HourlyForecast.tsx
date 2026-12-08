import { Droplets } from "lucide-react"
import { selectUpcomingHours } from "../services/weather"
import type { Forecast } from "../types/weather"
import { formatHour } from "../utils/dateTime"
import { getWeatherCondition } from "../utils/weatherCodes"

interface HourlyForecastProps {
  forecast: Forecast
}

function formatTemp(value: number | null): string {
  return value === null ? "--" : `${Math.round(value)}°`
}

export default function HourlyForecast({ forecast }: HourlyForecastProps) {
  const hours = selectUpcomingHours(forecast, 24)
  if (hours.length === 0) return null

  return (
    <section
      className="hourly-forecast"
      aria-label="Previsão das próximas 24 horas"
    >
      <h2 className="section-title">Próximas 24 horas</h2>
      <ul
        className="hourly-list"
        tabIndex={0}
        aria-label="Horários das próximas 24 horas. Role horizontalmente para ver mais."
      >
        {hours.map((entry) => {
          const condition = getWeatherCondition(entry.weatherCode)
          const Icon = condition.icon
          return (
            <li key={entry.time} className="hourly-item">
              <span className="hourly-time">{formatHour(entry.time) ?? "--"}</span>
              <Icon className="hourly-icon" aria-hidden="true" />
              <span className="hourly-temp">{formatTemp(entry.temperature)}</span>
              {entry.precipitationProbability !== null && (
                <span className="hourly-rain">
                  <Droplets className="rain-icon" aria-hidden="true" />
                  {entry.precipitationProbability}%
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}