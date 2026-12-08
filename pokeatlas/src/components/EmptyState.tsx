import { Heart, SearchX } from "lucide-react"

interface EmptyStateProps {
  /** "no-results": filtros não encontraram nada. "no-favorites": sem favoritos salvos. */
  variant: "no-results" | "no-favorites"
  onClearFilters?: () => void
}

/** Estados sem resultados, com orientação e ação de limpar filtros. */
export default function EmptyState({ variant, onClearFilters }: EmptyStateProps) {
  if (variant === "no-favorites") {
    return (
      <div className="empty-state" role="status">
        <Heart aria-hidden="true" className="empty-state__icon" />
        <h2 className="empty-state__title">Você ainda não salvou nenhum Pokémon favorito.</h2>
        <p className="empty-state__text">
          Use o botão de coração em um card para salvar Pokémon e depois ative "Mostrar apenas
          favoritos".
        </p>
      </div>
    )
  }

  return (
    <div className="empty-state" role="status">
      <SearchX aria-hidden="true" className="empty-state__icon" />
      <h2 className="empty-state__title">Nenhum Pokémon encontrado</h2>
      <p className="empty-state__text">
        Tente buscar outro nome ou número, ou limpe os filtros para ver todo o catálogo.
      </p>
      {onClearFilters && (
        <button type="button" className="btn btn--primary" onClick={onClearFilters}>
          Limpar filtros
        </button>
      )}
    </div>
  )
}