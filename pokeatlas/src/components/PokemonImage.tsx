import { useState } from "react"
import { formatPokemonName } from "../utils/formatPokemon"
import type { Pokemon } from "../types/pokemon"

interface PokemonImageProps {
  pokemon: Pokemon
  /** Tamanho visual: card (grade) ou dialog (modal de detalhes). */
  size?: "card" | "dialog"
}

/**
 * Exibe a imagem do Pokémon com a prioridade exigida:
 * official-artwork → front_default → placeholder acessível.
 * Trata também falha de carregamento de uma URL válida.
 */
export default function PokemonImage({ pokemon, size = "card" }: PokemonImageProps) {
  const [hasFailed, setHasFailed] = useState(false)

  const displayName = formatPokemonName(pokemon.name)
  const source =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ??
    pokemon.sprites?.front_default ??
    null

  if (!source || hasFailed) {
    return (
      <div className={`pokemon-image pokemon-image--${size} pokemon-image--placeholder`}>
        <span className="pokeball pokeball--placeholder" aria-hidden="true" />
        <span className="pokemon-image__placeholder-text">Sem imagem</span>
      </div>
    )
  }

  return (
    <img
      className={`pokemon-image pokemon-image--${size}`}
      src={source}
      alt={`Imagem de ${displayName}`}
      loading="lazy"
      onError={() => setHasFailed(true)}
    />
  )
}