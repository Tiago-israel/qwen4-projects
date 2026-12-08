import type { Forecast } from "../types/weather"
import { extractLocalDate, formatWeekday } from "../utils/dateTime"
import { getWeatherCondition } from "../utils/weatherCodes"

interface DailyForecastProps {
  forecast: Forecast
}

function formatTemp(value: number | null): string {
  return value === null ? "--" : `${Math.round(value)}°`
}

export default function DailyForecast({ forecast }: DailyForecastProps) {
  const days = forecast.daily.slice(0, 7)
  if (days.length === 0) return null
  const todayDate = extractLocalDate(forecast.current?.time ?? null)

  return (
    <section className="daily-forecast" aria-label="Previsão para os próximos 7 dias">
      <h2 className="section-title">Próximos 7 dias</h2>
      <ul className="daily-list">
        {days.map((day, index) => {
          const condition = getWeatherCondition(day.weatherCode)
          const Icon = condition.icon
          const isToday =
            index === 0 &&
            todayDate !== null &&
            extractLocalDate(day.date) === todayDate
          const dayLabel = isToday ? "Hoje" : (formatWeekday(day.date) ?? "--")
          return (
            <li key={day.date} className="daily-item">
              <span className="daily-day">{dayLabel}</span>
              <Icon className="daily-icon" aria-hidden="true" />
              <span className="daily-condition">{condition.description}</span>
              <span className="daily-temp">
                {formatTemp(day.temperatureMin)} / {formatTemp(day.temperatureMax)}
              </span>
              {day.precipitationProbabilityMax !== null && (
                <span className="daily-rain">Chuva: {day.precipitationProbabilityMax}%</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}