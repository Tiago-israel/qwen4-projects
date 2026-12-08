import { motion } from 'motion/react'
import { springSnappy } from '../lib/motion.js'

const FILTERS = [
  { id: 'all', label: 'Todas' },
  { id: 'active', label: 'Ativas' },
  { id: 'done', label: 'Concluídas' },
]

export function FilterBar({ value, onChange, counts }) {
  return (
    <div className="flex gap-1 rounded-full border border-line bg-surface p-1">
      {FILTERS.map((filter) => {
        const active = value === filter.id
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(filter.id)}
            aria-pressed={active}
            className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 sm:px-4 ${
              active ? 'text-accent-ink' : 'text-muted hover:text-ink'
            }`}
          >
            {active && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-accent"
                transition={springSnappy}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {filter.label}
              <span
                className={`rounded-full px-1.5 text-xs tabular-nums ${
                  active ? 'bg-accent-ink/15' : 'bg-raised'
                }`}
              >
                {counts[filter.id]}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}