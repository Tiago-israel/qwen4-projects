export default function LoadingState() {
  return (
    <div className="loading-state" role="status">
      <p className="visually-hidden">Carregando a previsão do tempo…</p>
      <div className="skeleton skeleton-card" aria-hidden="true" />
      <div className="skeleton-details" aria-hidden="true">
        <div className="skeleton skeleton-detail" />
        <div className="skeleton skeleton-detail" />
        <div className="skeleton skeleton-detail" />
        <div className="skeleton skeleton-detail" />
        <div className="skeleton skeleton-detail" />
      </div>
      <div className="skeleton skeleton-strip" aria-hidden="true" />
    </div>
  )
}