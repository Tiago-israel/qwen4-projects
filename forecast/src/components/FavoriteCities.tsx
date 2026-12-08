import { MapPin, X } from "lucide-react"
import type { City, FavoriteCity } from "../types/city"

interface FavoriteCitiesProps {
  favorites: FavoriteCity[]
  selectedCityId: number
  onSelect: (city: City) => void
  onRemove: (city: FavoriteCity) => void
  error: string | null
  onRetry: () => void
  isResolving: boolean
}

export default function FavoriteCities({
  favorites,
  selectedCityId,
  onSelect,
  onRemove,
  error,
  onRetry,
  isResolving,
}: FavoriteCitiesProps) {
  return (
    <section className="favorite-cities" aria-label="Cidades favoritas">
      <h2 className="section-title">Cidades favoritas</h2>
      {error !== null && (
        <div className="favorite-error" role="alert">
          <p className="favorite-error-text">{error}</p>
          <button
            type="button"
            className="link-button"
            onClick={onRetry}
            disabled={isResolving}
          >
            Tentar novamente
          </button>
        </div>
      )}
      {favorites.length === 0 ? (
        <p className="favorites-empty">Nenhum favorito salvo ainda.</p>
      ) : (
        <ul className="favorites-list">
          {favorites.map((city) => {
            const isSelected = city.id === selectedCityId
            const locationLine = [city.name, city.admin1].filter(Boolean).join(", ")
            return (
              <li key={city.id}>
                <button
                  type="button"
                  className={`favorite-chip${isSelected ? " favorite-chip--active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(city)}
                >
                  <MapPin className="chip-icon" aria-hidden="true" />
                  <span className="favorite-name">{locationLine}</span>
                  {city.country !== undefined && (
                    <span className="favorite-country">{city.country}</span>
                  )}
                </button>
                <button
                  type="button"
                  className="favorite-remove"
                  aria-label={`Remover ${city.name} dos favoritos`}
                  onClick={() => onRemove(city)}
                >
                  <X className="button-icon" aria-hidden="true" />
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}