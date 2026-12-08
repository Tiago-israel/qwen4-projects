interface LoadingStateProps {
  /** Texto anunciado a leitores de tela; padrão: carregamento do catálogo. */
  message?: string
}

/** Skeletons estáticos + texto acessível enquanto os dados carregam. */
export default function LoadingState({ message = "Carregando Pokémon..." }: LoadingStateProps) {
  return (
    <div className="loading-state">
      <p className="loading-state__text" role="status">
        {message}
      </p>
      <div className="pokemon-grid" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="card-skeleton card-skeleton--page" key={index}>
            <div className="card-skeleton card-skeleton--image" />
            <div className="card-skeleton card-skeleton--line" />
            <div className="card-skeleton card-skeleton--line card-skeleton--short" />
          </div>
        ))}
      </div>
    </div>
  )
}