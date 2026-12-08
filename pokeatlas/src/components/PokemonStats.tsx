import type { CSSProperties } from "react"
import { formatStatValue } from "../utils/formatPokemon"
import type { PokemonStat } from "../types/pokemon"

/** Estatísticas exibidas no modal, em ordem, identificadas por `stat.name`. */
const STAT_ORDER: { name: string; label: string }[] = [
  { name: "hp", label: "HP" },
  { name: "attack", label: "Ataque" },
  { name: "defense", label: "Defesa" },
  { name: "special-attack", label: "Ataque especial" },
  { name: "special-defense", label: "Defesa especial" },
  { name: "speed", label: "Velocidade" },
]

/** Valor de referência da escala das barras (maior stat base comum da API). */
const STAT_MAX = 255

interface PokemonStatsProps {
  stats: PokemonStat[]
}

/**
 * Estatísticas base identificadas pelo nome (sem depender da posição no array
 * da API). Cada linha mostra o valor numérico e uma barra em CSS puro; a barra
 * nunca ultrapassa a escala e o valor permanece visível mesmo no limite.
 * Estatística ausente → "--".
 */
export default function PokemonStats({ stats }: PokemonStatsProps) {
  return (
    <dl className="stats-list">
      {STAT_ORDER.map(({ name, label }, index) => {
        const match = stats.find((stat) => stat.stat.name === name)
        const baseStat = match !== undefined ? match.base_stat : null
        const value =
          typeof baseStat === "number" && Number.isFinite(baseStat) ? baseStat : null
        const percentage =
          value === null ? 0 : Math.min(100, Math.max(0, (value / STAT_MAX) * 100))

        return (
          <div
            className="stats-list__row"
            key={name}
            style={{ "--row-i": index } as CSSProperties}
          >
            <dt className="stats-list__label">{label}</dt>
            <dd className="stats-list__value">
              <span className="stats-list__track" aria-hidden="true">
                <span className="stats-list__fill" style={{ width: `${percentage}%` }} />
              </span>
              <span className="stats-list__number">{formatStatValue(value)}</span>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}