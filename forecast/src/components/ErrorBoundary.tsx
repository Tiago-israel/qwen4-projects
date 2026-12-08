import { Component, type ErrorInfo, type ReactNode } from "react"
import { AlertTriangle, RefreshCw } from "lucide-react"

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
}

// Captura erros de renderização da árvore inteira e oferece uma saída
// de recuperação em vez de deixar a página em branco.
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("Erro não tratado na interface:", error, errorInfo.componentStack)
  }

  handleReset = (): void => {
    this.setState({ hasError: false })
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="error-state" role="alert">
          <AlertTriangle className="error-icon" aria-hidden="true" />
          <p className="error-message">Algo deu errado ao exibir a aplicação.</p>
          <button type="button" className="retry-button" onClick={this.handleReset}>
            <RefreshCw className="button-icon" aria-hidden="true" />
            Tentar novamente
          </button>
        </div>
      )
    }
    return this.props.children
  }
}