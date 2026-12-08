import { useState } from 'react'
import { motion } from 'motion/react'
import { PlusIcon } from './icons.jsx'
import { springSnappy } from '../lib/motion.js'

const PRIORITIES = [
  { id: 'baixa', label: 'Baixa', color: 'var(--color-low)' },
  { id: 'media', label: 'Média', color: 'var(--color-mid)' },
  { id: 'alta', label: 'Alta', color: 'var(--color-high)' },
]

export function TaskComposer({ onAdd }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('media')
  const canSubmit = title.trim().length > 0

  function handleSubmit(event) {
    event.preventDefault()
    if (!canSubmit) return
    onAdd(title.trim(), priority)
    setTitle('')
    setPriority('media')
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
      <div className="flex gap-2">
        <label htmlFor="nova-tarefa" className="sr-only">
          Nova tarefa
        </label>
        <input
          id="nova-tarefa"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="O que precisa ser feito?"
          maxLength={200}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-control border border-line bg-surface px-4 py-3 text-ink transition-colors duration-150 placeholder:text-muted focus:border-accent/60"
        />
        <motion.button
          type="submit"
          disabled={!canSubmit}
          whileTap={canSubmit ? { scale: 0.94 } : undefined}
          transition={springSnappy}
          className="flex shrink-0 items-center gap-2 rounded-control bg-accent px-4 py-3 font-medium text-accent-ink transition-opacity duration-150 disabled:cursor-not-allowed disabled:opacity-40 sm:px-5"
        >
          <PlusIcon className="size-4" />
          <span className="hidden sm:inline">Adicionar</span>
        </motion.button>
      </div>

      <div className="flex items-center gap-1.5" role="group" aria-label="Prioridade da nova tarefa">
        <span className="mr-1 text-xs text-muted">Prioridade</span>
        {PRIORITIES.map((option) => {
          const selected = priority === option.id
          return (
            <motion.button
              key={option.id}
              type="button"
              onClick={() => setPriority(option.id)}
              whileTap={{ scale: 0.92 }}
              transition={springSnappy}
              aria-pressed={selected}
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors duration-150"
              style={{
                color: selected ? option.color : 'var(--color-muted)',
                backgroundColor: selected
                  ? `color-mix(in oklch, ${option.color} 18%, transparent)`
                  : 'var(--color-raised)',
              }}
            >
              <span className="size-1.5 rounded-full bg-current" />
              {option.label}
            </motion.button>
          )
        })}
      </div>
    </form>
  )
}