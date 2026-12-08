import { MapPin } from "lucide-react"
import type { City } from "../types/city"

interface SearchResultsProps {
  cities: City[]
  activeIndex: number | null
  onSelect: (city: City) => void
  onActiveChange: (index: number) => void
}

export default function SearchResults({
  cities,
  activeIndex,
  onSelect,
  onActiveChange,
}: SearchResultsProps) {
  return (
    <ul
      className="search-results"
      id="city-search-results"
      role="listbox"
      aria-label="Resultados da busca"
    >
      {cities.map((city, index) => {
        const isActive = index === activeIndex
        return (
          <li
            key={city.id}
            id={`city-option-${city.id}`}
            role="option"
            aria-selected={isActive}
            className={`search-result${isActive ? " search-result--active" : ""}`}
            onClick={() => onSelect(city)}
            onMouseEnter={() => onActiveChange(index)}
          >
            <MapPin className="result-icon" aria-hidden="true" />
            <span className="result-text">
              <span className="result-name">{city.name}</span>
              {(city.admin1 !== undefined || city.country !== undefined) && (
                <span className="result-region">
                  {[city.admin1, city.country].filter(Boolean).join(" · ")}
                </span>
              )}
            </span>
          </li>
        )
      })}
    </ul>
  )
}