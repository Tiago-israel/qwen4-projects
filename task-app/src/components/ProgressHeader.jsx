import { motion } from 'motion/react'
import { springSoft } from '../lib/motion.js'

const today = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date())

export function ProgressHeader({ total, done, themeAction }) {
  const ratio = total > 0 ? done / total : 0
  // Nível da "água": 36 = vazio (fundo do círculo), 4 = cheio (topo).
  // Em 100%, sobe além da borda para a onda não deixar entalhe no topo.
  const level = ratio >= 1 ? -8 : 36 - 32 * ratio

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-3xl font-bold tracking-tight text-balance">
          Tarefas
        </h1>
        <p className="mt-1 truncate text-sm text-muted first-letter:uppercase">
          {today} · {done} de {total} concluídas
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {themeAction}
        <span className="text-sm font-semibold tabular-nums text-muted">
          {Math.round(ratio * 100)}%
        </span>
        <div
          className="relative grid size-14 shrink-0 place-items-center"
          role="img"
          aria-label={`${Math.round(ratio * 100)}% das tarefas concluídas`}
        >
          <svg viewBox="0 0 40 40" className="size-14">
            <defs>
              <clipPath id="liquid-clip">
                <circle cx="20" cy="20" r="16" />
              </clipPath>
            </defs>
            <circle cx="20" cy="20" r="16" fill="none" stroke="var(--color-line)" strokeWidth="2" />
            <g clipPath="url(#liquid-clip)">
              <motion.g initial={false} animate={{ y: level - 36 }} transition={springSoft}>
                <motion.path
                  d="M-24 36q6-5 12 0t12 0t12 0t12 0t12 0t12 0t12 0V200H-24Z"
                  fill="var(--color-accent)"
                  animate={{ x: [0, -24] }}
                  transition={{ repeat: Infinity, duration: 3.2, ease: 'linear' }}
                />
              </motion.g>
            </g>
          </svg>
        </div>
      </div>
    </header>
  )
}