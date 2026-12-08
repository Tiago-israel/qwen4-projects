import { motion } from 'motion/react'
import { InboxIcon } from './icons.jsx'
import { easeOut } from '../lib/motion.js'

export function EmptyState({ title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: easeOut }}
      className="flex flex-col items-center gap-3 rounded-card border border-dashed border-line bg-surface/50 px-6 py-12 text-center"
    >
      <span className="grid size-12 place-items-center rounded-full bg-raised text-muted">
        <InboxIcon className="size-6" />
      </span>
      <h2 className="font-display text-lg font-semibold">{title}</h2>
      <p className="max-w-xs text-sm text-pretty text-muted">{description}</p>
      {action}
    </motion.div>
  )
}