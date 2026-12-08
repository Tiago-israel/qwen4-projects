import { Heart } from "lucide-react"

interface HeaderProps {
  favoritesCount: number
}

/** Cabeçalho com símbolo de Pokébola (CSS), nome, subtítulo e contagem de favoritos. */
export default function Header({ favoritesCount }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="app-header__inner">
        <div className="app-header__brand">
          <span className="pokeball" aria-hidden="true" />
          <div className="app-header__titles">
            <h1 className="app-header__title">PokéAtlas</h1>
            <p className="app-header__subtitle">
              Explore, descubra e salve seus Pokémon favoritos.
            </p>
          </div>
        </div>
        <p className="app-header__favorites" aria-live="polite">
          <Heart aria-hidden="true" className="app-header__favorites-icon" />
          <span key={favoritesCount} className="app-header__favorites-count">
            {favoritesCount === 1
              ? "1 favorito salvo"
              : `${favoritesCount} favoritos salvos`}
          </span>
        </p>
      </div>
    </header>
  )
}