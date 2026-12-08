import type { CSSProperties } from "react"
import { Heart } from "lucide-react"
import PokemonImage from "./PokemonImage"
import PokemonTypes from "./PokemonTypes"
import { formatPokemonName, formatPokemonNumber } from "../utils/formatPokemon"
import { getTypeInfo } from "../utils/pokemonTypes"
import type { Pokemon, PokemonIndexEntry } from "../types/pokemon"

interface PokemonCardProps {
  entry: PokemonIndexEntry
  /** Posição na página atual — alimenta o delay da entrada em cascata. */
  index: number
  pokemon: Pokemon | undefined
  hasError: boolean
  isFavorite: boolean
  onOpenDetails: (id: number) => void
  onToggleFavorite: (id: number) => void
  onRetry: (id: number) => void
}

/**
 * Card da grade. Abrir detalhes e favoritar são ações separadas: o botão de
 * favorito fica acima da área de "abrir" (z-index), sem aninhar elementos
 * interativos. Falha de um card não esconde os demais.
 */
export default function PokemonCard({
  entry,
  index,
  pokemon,
  hasError,
  isFavorite,
  onOpenDetails,
  onToggleFavorite,
  onRetry,
}: PokemonCardProps) {
  if (pokemon) {
    const displayName = formatPokemonName(pokemon.name)
    const number = formatPokemonNumber(pokemon.id)
    const firstType = pokemon.types[0]
    const tintStyle = firstType
      ? ({ "--type-color": getTypeInfo(firstType.type.name).color } as CSSProperties)
      : undefined
    const cardStyle = { "--i": index, ...(tintStyle ?? {}) } as CSSProperties

    return (
      <article className="pokemon-card" style={cardStyle}>
        <button
          type="button"
          className="pokemon-card__open"
          aria-label={`Ver detalhes de ${displayName}`}
          onClick={() => onOpenDetails(pokemon.id)}
        />
        <div className="pokemon-card__media">
          <PokemonImage pokemon={pokemon} />
        </div>
        <div className="pokemon-card__info">
          <p className="pokemon-card__number">#{number}</p>
          <h3 className="pokemon-card__name">{displayName}</h3>
          <PokemonTypes types={pokemon.types} />
        </div>
        <button
          type="button"
          className={`pokemon-card__favorite${isFavorite ? " pokemon-card__favorite--active" : ""}`}
          aria-pressed={isFavorite}
          aria-label={`Favoritar ${displayName}`}
          onClick={() => onToggleFavorite(pokemon.id)}
        >
          <Heart aria-hidden="true" className="pokemon-card__favorite-icon" />
        </button>
      </article>
    )
  }

  if (hasError) {
    return (
      <article className="pokemon-card pokemon-card--error">
        <p className="pokemon-card__error-text">
          Não foi possível carregar os dados deste Pokémon.
        </p>
        <button type="button" className="btn btn--outline" onClick={() => onRetry(entry.id)}>
          Tentar novamente
        </button>
      </article>
    )
  }

  return (
    <article className="pokemon-card pokemon-card--skeleton" aria-busy="true">
      <span className="sr-only">Carregando Pokémon...</span>
      <div className="card-skeleton card-skeleton--image" aria-hidden="true" />
      <div className="card-skeleton card-skeleton--line" aria-hidden="true" />
      <div className="card-skeleton card-skeleton--line card-skeleton--short" aria-hidden="true" />
    </article>
  )
}