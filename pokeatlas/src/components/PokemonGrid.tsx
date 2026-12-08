import PokemonCard from "./PokemonCard"
import type { Pokemon, PokemonIndexEntry } from "../types/pokemon"

interface PokemonGridProps {
  entries: PokemonIndexEntry[]
  details: Record<number, Pokemon | undefined>
  failedIds: ReadonlySet<number>
  favorites: ReadonlySet<number>
  onOpenDetails: (id: number) => void
  onToggleFavorite: (id: number) => void
  onRetry: (id: number) => void
}

/** Grade de cards dos Pokémon da página atual. */
export default function PokemonGrid({
  entries,
  details,
  failedIds,
  favorites,
  onOpenDetails,
  onToggleFavorite,
  onRetry,
}: PokemonGridProps) {
  return (
    <div className="pokemon-grid">
      {entries.map((entry, index) => (
        <PokemonCard
          key={entry.id}
          index={index}
          entry={entry}
          pokemon={details[entry.id]}
          hasError={failedIds.has(entry.id)}
          isFavorite={favorites.has(entry.id)}
          onOpenDetails={onOpenDetails}
          onToggleFavorite={onToggleFavorite}
          onRetry={onRetry}
        />
      ))}
    </div>
  )
}