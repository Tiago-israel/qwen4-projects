import type { FormEvent } from "react"
import { Search } from "lucide-react"
import TypeSelect from "./TypeSelect"

interface SearchFiltersProps {
  searchInput: string
  onSearchInputChange: (value: string) => void
  onSearchSubmit: () => void
  selectedType: string
  onTypeChange: (value: string) => void
  onlyFavorites: boolean
  onToggleOnlyFavorites: () => void
  onClearFilters: () => void
}

/** Formulário de busca, filtro por tipo, controle de favoritos e "Limpar filtros". */
export default function SearchFilters({
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  selectedType,
  onTypeChange,
  onlyFavorites,
  onToggleOnlyFavorites,
  onClearFilters,
}: SearchFiltersProps) {
  // O envio do formulário (botão ou Enter no campo) dispara a busca.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearchSubmit()
  }

  return (
    <form className="search-filters" role="search" onSubmit={handleSubmit}>
      <div className="search-filters__field search-filters__field--search">
        <label className="search-filters__label" htmlFor="pokemon-search">
          Buscar Pokémon
        </label>
        <input
          className="search-filters__input"
          id="pokemon-search"
          type="search"
          value={searchInput}
          onChange={(event) => onSearchInputChange(event.target.value)}
          placeholder="Busque por nome ou número. Ex.: Pikachu ou 25"
          autoComplete="off"
        />
      </div>

      <button type="submit" className="btn btn--primary search-filters__submit">
        <Search aria-hidden="true" />
        Buscar
      </button>

      <div className="search-filters__field">
        <label className="search-filters__label" htmlFor="type-filter" id="type-filter-label">
          Tipo
        </label>
        <TypeSelect value={selectedType} onChange={onTypeChange} />
      </div>

      <label className="search-filters__favorites" htmlFor="only-favorites">
        <input
          id="only-favorites"
          type="checkbox"
          checked={onlyFavorites}
          onChange={onToggleOnlyFavorites}
        />
        Mostrar apenas favoritos
      </label>

      <button
        type="button"
        className="btn btn--ghost search-filters__clear"
        onClick={onClearFilters}
      >
        Limpar filtros
      </button>
    </form>
  )
}