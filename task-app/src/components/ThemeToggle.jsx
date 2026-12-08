import { AnimatePresence, motion } from 'motion/react'
import { MoonIcon, SunIcon } from './icons.jsx'
import { springSnappy } from '../lib/motion.js'

export function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'claro' : 'escuro'
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.9 }}
      transition={springSnappy}
      aria-label={`Ativar tema ${next}`}
      title={`Ativar tema ${next}`}
      className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface text-muted transition-colors duration-150 hover:text-ink"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -120, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 120, scale: 0.5, opacity: 0 }}
          transition={springSnappy}
          className="grid place-items-center"
        >
          {theme === 'dark' ? (
            <SunIcon className="size-5" />
          ) : (
            <MoonIcon className="size-5" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}