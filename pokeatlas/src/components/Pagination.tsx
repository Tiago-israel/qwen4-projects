import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
  page: number
  totalPages: number
  onPrevious: () => void
  onNext: () => void
}

/** Navegação "Anterior"/"Próxima", com botões desabilitados nas bordas. */
export default function Pagination({ page, totalPages, onPrevious, onNext }: PaginationProps) {
  return (
    <nav className="pagination" aria-label="Navegação de páginas">
      <button
        type="button"
        className="btn btn--outline"
        onClick={onPrevious}
        disabled={page <= 1}
      >
        <ChevronLeft aria-hidden="true" />
        Anterior
      </button>
      <p className="pagination__status">
        Página {page} de {totalPages}
      </p>
      <button
        type="button"
        className="btn btn--outline"
        onClick={onNext}
        disabled={page >= totalPages}
      >
        Próxima
        <ChevronRight aria-hidden="true" />
      </button>
    </nav>
  )
}