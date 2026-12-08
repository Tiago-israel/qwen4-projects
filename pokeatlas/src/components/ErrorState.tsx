import { AlertTriangle } from "lucide-react"

interface ErrorStateProps {
  message: string
  onRetry: () => void
  retryLabel?: string
}

/** Estado de erro geral (catálogo ou filtro de tipo), com botão de nova tentativa. */
export default function ErrorState({ message, onRetry, retryLabel = "Tentar novamente" }: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <AlertTriangle aria-hidden="true" className="error-state__icon" />
      <p className="error-state__message">{message}</p>
      <button type="button" className="btn btn--primary" onClick={onRetry}>
        {retryLabel}
      </button>
    </div>
  )
}