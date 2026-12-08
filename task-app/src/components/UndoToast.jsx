import { motion } from 'motion/react'
import { springSnappy } from '../lib/motion.js'

export function UndoToast({ label, onUndo, onDismiss }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.96, transition: { duration: 0.15 } }}
        transition={springSnappy}
        className="pointer-events-auto flex items-center gap-3 rounded-control border border-line bg-raised py-2.5 pl-4 pr-2.5 shadow-lg shadow-black/30"
      >
        <span className="text-sm">{label}</span>
        <motion.button
          type="button"
          onClick={onUndo}
          whileTap={{ scale: 0.94 }}
          className="rounded-full bg-accent px-3 py-1.5 text-sm font-medium text-accent-ink"
        >
          Desfazer
        </motion.button>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fechar aviso"
          className="grid size-8 place-items-center rounded-full text-muted transition-colors hover:text-ink"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-4">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </motion.div>
    </div>
  )
}