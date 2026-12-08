import { AlertTriangle, RefreshCw } from "lucide-react"

interface ErrorStateProps {
  message: string
  detail?: string | null
  onRetry: () => void
}

export default function ErrorState({ message, detail, onRetry }: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <AlertTriangle className="error-icon" aria-hidden="true" />
      <p className="error-message">{message}</p>
      {detail !== undefined && detail !== null && <p className="error-detail">{detail}</p>}
      <button type="button" className="retry-button" onClick={onRetry}>
        <RefreshCw className="button-icon" aria-hidden="true" />
        Tentar novamente
      </button>
    </div>
  )
}