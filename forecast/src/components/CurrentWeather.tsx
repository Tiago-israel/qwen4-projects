import { Heart } from "lucide-react"
import type { City } from "../types/city"
import type { Forecast, TemperatureUnit } from "../types/weather"
import { formatHour } from "../utils/dateTime"
import { getWeatherCondition } from "../utils/weatherCodes"

interface CurrentWeatherProps {
  city: City
  forecast: Forecast
  unit: TemperatureUnit
  isFavorite: boolean
  onToggleFavorite: () => void
  isResolvingFavorite?: boolean
}

function formatTemperature(value: number | null): string {
  return value === null ? "--" : `${Math.round(value)}°`
}

export default function CurrentWeather({
  city,
  forecast,
  unit,
  isFavorite,
  onToggleFavorite,
  isResolvingFavorite = false,
}: CurrentWeatherProps) {
  const current = forecast.current
  const condition = getWeatherCondition(current?.weatherCode, current?.isDay)
  const Icon = condition.icon
  const locationLine = [city.name, city.admin1]
    .filter((part): part is string => Boolean(part))
    .join(", ")
  const today = forecast.daily[0] ?? null
  const updatedHour = formatHour(current?.time ?? null)
  const unitName = unit === "celsius" ? "Celsius" : "Fahrenheit"
  const temperatureAria =
    current?.temperature == null
      ? "Temperatura atual indisponível"
      : `Temperatura atual: ${Math.round(current.temperature)} graus ${unitName}`

  return (
    <section className="current-weather" aria-label={`Condições atuais em ${city.name}`}>
      <div className="current-heading">
        <div className="current-location">
          <h2 className="current-city">{locationLine}</h2>
          {city.country !== undefined && <p className="current-country">{city.country}</p>}
        </div>
        <button
          type="button"
          className={`favorite-toggle${isFavorite ? " favorite-toggle--active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? `Remover ${city.name} dos favoritos` : `Favoritar ${city.name}`
          }
          onClick={onToggleFavorite}
          disabled={isResolvingFavorite}
        >
          <Heart
            className="button-icon"
            aria-hidden="true"
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>
      <div className="current-main">
        <Icon className="current-icon" aria-hidden="true" />
        <div className="current-readout">
          <p className="current-temperature" aria-label={temperatureAria}>
            {formatTemperature(current?.temperature ?? null)}
          </p>
          <p className="current-condition">{condition.description}</p>
        </div>
      </div>
      <div className="current-extra">
        <p className="current-minmax">
          Máx. {formatTemperature(today?.temperatureMax ?? null)} · Mín.{" "}
          {formatTemperature(today?.temperatureMin ?? null)}
        </p>
        <p className="current-feels">
          Sensação térmica: {formatTemperature(current?.apparentTemperature ?? null)}
        </p>
        <p className="current-updated">
          Dados atualizados às {updatedHour ?? "--"}
        </p>
      </div>
    </section>
  )
}