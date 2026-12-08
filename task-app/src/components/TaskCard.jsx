import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, Reorder, motion, useDragControls, useReducedMotion } from 'motion/react'
import { GripIcon, PencilIcon, TrashIcon } from './icons.jsx'
import { easeOut, springBouncy, springSnappy } from '../lib/motion.js'

const dateFormatter = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' })

const PRIORITIES = {
  baixa: { label: 'Baixa', color: 'var(--color-low)' },
  media: { label: 'Média', color: 'var(--color-mid)' },
  alta: { label: 'Alta', color: 'var(--color-high)' },
}

const PARTICLES = Array.from({ length: 8 }, (_, index) => (index / 8) * Math.PI * 2)

export function TaskCard({ task, onToggle, onRename, onDelete, onCyclePriority }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.title)
  const [burst, setBurst] = useState(0)
  const dragControls = useDragControls()
  const inputRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const priority = PRIORITIES[task.priority ?? 'media']

  useEffect(() => {
    if (editing) inputRef.current?.select()
  }, [editing])

  function startEditing() {
    setDraft(task.title)
    setEditing(true)
  }

  function commit() {
    const next = draft.trim()
    setEditing(false)
    if (next && next !== task.title) onRename(task.id, next)
  }

  function cancel() {
    setDraft(task.title)
    setEditing(false)
  }

  function handleToggle() {
    if (!task.done && !reduceMotion) setBurst((count) => count + 1)
    onToggle(task.id)
  }

  return (
    <Reorder.Item
      as="li"
      value={task}
      layout
      dragListener={false}
      dragControls={dragControls}
      initial={{ opacity: 0, y: -12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18, ease: 'easeIn' } }}
      whileDrag={{
        scaleX: 1.07,
        scaleY: 0.95,
        rotate: -0.8,
        zIndex: 10,
        boxShadow: '0 18px 44px rgb(0 0 0 / 0.4)',
      }}
      transition={springBouncy}
      className="group relative flex items-start gap-2.5 rounded-card border border-line bg-surface p-3.5 sm:gap-3 sm:p-4"
    >
      <button
        type="button"
        aria-label={`Reordenar tarefa: ${task.title}`}
        onPointerDown={(event) => dragControls.start(event)}
        className="cursor-grab touch-none rounded-md p-1 text-muted opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-70 active:cursor-grabbing"
      >
        <GripIcon className="size-4" />
      </button>

      <span className="relative shrink-0">
        <motion.button
          type="button"
          role="checkbox"
          aria-checked={task.done}
          aria-label={
            task.done
              ? `Marcar "${task.title}" como pendente`
              : `Concluir tarefa "${task.title}"`
          }
          onClick={handleToggle}
          whileTap={{ scale: 0.8 }}
          transition={springBouncy}
          className={`grid size-6 place-items-center rounded-full border-2 transition-colors duration-150 ${
            task.done
              ? 'border-accent bg-accent text-accent-ink'
              : 'border-line text-transparent hover:border-accent/70'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
            aria-hidden="true"
          >
            <motion.path
              d="M5 12.5l4.5 4.5L19 7.5"
              initial={false}
              animate={{ pathLength: task.done ? 1 : 0 }}
              transition={{ duration: 0.2, ease: easeOut }}
            />
          </svg>
        </motion.button>

        {/* Burst de partículas ao concluir */}
        <AnimatePresence>
          {!reduceMotion && burst > 0 && (
            <motion.span
              key={burst}
              className="pointer-events-none absolute inset-0 grid place-items-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
            >
              {PARTICLES.map((angle, index) => (
                <motion.span
                  key={index}
                  className="absolute size-1.5 rounded-full"
                  style={{
                    backgroundColor: index % 2 ? 'var(--color-accent)' : 'var(--color-mesh-b)',
                  }}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * 22,
                    y: Math.sin(angle) * 22,
                    scale: 0.3,
                    opacity: 0,
                  }}
                  transition={{ duration: 0.55, ease: easeOut }}
                />
              ))}
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onBlur={commit}
            onKeyDown={(event) => {
              if (event.key === 'Enter') commit()
              if (event.key === 'Escape') cancel()
            }}
            maxLength={200}
            aria-label={`Editar título da tarefa: ${task.title}`}
            className="w-full rounded-md border border-accent/50 bg-raised px-2 py-1 text-ink"
          />
        ) : (
          <p
            onDoubleClick={startEditing}
            className={`relative inline-block max-w-full break-words text-ink transition-colors duration-200 ${
              task.done ? 'text-muted' : ''
            }`}
          >
            {task.title}
            <motion.span
              aria-hidden="true"
              className="absolute left-0 top-1/2 h-px w-full origin-left bg-muted"
              initial={false}
              animate={{ scaleX: task.done ? 1 : 0 }}
              transition={{ duration: 0.25, ease: easeOut }}
            />
          </p>
        )}
        <div className="mt-1.5 flex items-center gap-2">
          <motion.button
            type="button"
            onClick={() => onCyclePriority(task.id)}
            whileTap={{ scale: 0.9 }}
            transition={springSnappy}
            aria-label={`Prioridade ${priority.label}. Clique para alterar`}
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-medium"
            style={{
              color: priority.color,
              backgroundColor: `color-mix(in oklch, ${priority.color} 14%, transparent)`,
            }}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {priority.label}
          </motion.button>
          <span className="text-xs tabular-nums text-muted">
            {dateFormatter.format(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="-mt-1 flex shrink-0 gap-1 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100 pointer-coarse:opacity-70">
        <motion.button
          type="button"
          onClick={startEditing}
          whileTap={{ scale: 0.9 }}
          aria-label={`Editar tarefa: ${task.title}`}
          className="grid size-8 place-items-center rounded-md text-muted transition-colors duration-150 hover:bg-raised hover:text-ink"
        >
          <PencilIcon className="size-4" />
        </motion.button>
        <motion.button
          type="button"
          onClick={() => onDelete(task)}
          whileTap={{ scale: 0.9 }}
          aria-label={`Excluir tarefa: ${task.title}`}
          className="grid size-8 place-items-center rounded-md text-muted transition-colors duration-150 hover:bg-danger-soft hover:text-danger"
        >
          <TrashIcon className="size-4" />
        </motion.button>
      </div>
    </Reorder.Item>
  )
}