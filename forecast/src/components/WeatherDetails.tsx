import { CloudRain, Droplets, Sunrise, Sunset, Wind } from "lucide-react"
import type { CurrentConditions, DailyEntry } from "../types/weather"
import { formatHour } from "../utils/dateTime"

interface WeatherDetailsProps {
  current: CurrentConditions | null
  today: DailyEntry | null
}

function formatWithUnit(value: number | null, unitText: string): string {
  if (value === null) return "--"
  return `${value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}${unitText}`
}

export default function WeatherDetails({ current, today }: WeatherDetailsProps) {
  const sunrise = formatHour(today?.sunrise ?? null)
  const sunset = formatHour(today?.sunset ?? null)

  return (
    <section className="weather-details" aria-label="Detalhes do tempo de hoje">
      <ul className="details-list">
        <li className="detail-card">
          <Droplets className="detail-icon" aria-hidden="true" />
          <span className="detail-label">Umidade relativa</span>
          <span className="detail-value">
            {formatWithUnit(current?.relativeHumidity ?? null, "%")}
          </span>
        </li>
        <li className="detail-card">
          <Wind className="detail-icon" aria-hidden="true" />
          <span className="detail-label">Vento</span>
          <span className="detail-value">
            {formatWithUnit(current?.windSpeed ?? null, " km/h")}
          </span>
        </li>
        <li className="detail-card">
          <CloudRain className="detail-icon" aria-hidden="true" />
          <span className="detail-label">Precipitação</span>
          <span className="detail-value">
            {formatWithUnit(current?.precipitation ?? null, " mm")}
          </span>
        </li>
        <li className="detail-card">
          <Sunrise className="detail-icon" aria-hidden="true" />
          <span className="detail-label">Nascer do sol</span>
          <span className="detail-value">{sunrise ?? "--"}</span>
        </li>
        <li className="detail-card">
          <Sunset className="detail-icon" aria-hidden="true" />
          <span className="detail-label">Pôr do sol</span>
          <span className="detail-value">{sunset ?? "--"}</span>
        </li>
      </ul>
    </section>
  )
}