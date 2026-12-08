import type { CSSProperties } from "react"
import { getTypeInfo } from "../utils/pokemonTypes"
import type { PokemonTypeSlot } from "../types/pokemon"

interface PokemonTypesProps {
  types: PokemonTypeSlot[]
}

/**
 * Tipos como etiquetas coloridas. O nome do tipo está sempre visível —
 * a cor é apenas um complemento e nunca o único meio de comunicação.
 */
export default function PokemonTypes({ types }: PokemonTypesProps) {
  if (types.length === 0) {
    return <span className="type-badge type-badge--empty">--</span>
  }

  return (
    <ul className="type-list" aria-label="Tipos do Pokémon">
      {types.map((typeSlot) => {
        const info = getTypeInfo(typeSlot.type.name)
        const style = { "--type-color": info.color } as CSSProperties
        return (
          <li
            key={`${typeSlot.slot}-${typeSlot.type.name}`}
            className="type-badge"
            style={style}
          >
            <span className="type-badge__dot" aria-hidden="true" />
            {info.label}
          </li>
        )
      })}
    </ul>
  )
}