import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, Reorder } from 'motion/react'
import { useTasks } from './hooks/useTasks.js'
import { useTheme } from './hooks/useTheme.js'
import { ThemeToggle } from './components/ThemeToggle.jsx'
import { TaskComposer } from './components/TaskComposer.jsx'
import { FilterBar } from './components/FilterBar.jsx'
import { ProgressHeader } from './components/ProgressHeader.jsx'
import { TaskCard } from './components/TaskCard.jsx'
import { EmptyState } from './components/EmptyState.jsx'
import { UndoToast } from './components/UndoToast.jsx'
import { springSnappy } from './lib/motion.js'

const FILTERS = {
  all: () => true,
  active: (task) => !task.done,
  done: (task) => task.done,
}

function truncate(title) {
  return title.length > 24 ? `${title.slice(0, 24)}…` : title
}

export default function App() {
  const {
    tasks,
    setTasks,
    addTask,
    toggleTask,
    renameTask,
    removeTask,
    restoreTask,
    clearCompleted,
    reorderTasks,
    cyclePriority,
  } = useTasks()
  const [filter, setFilter] = useState('all')
  const [undo, setUndo] = useState(null)
  const { theme, toggleTheme } = useTheme()

  const visible = useMemo(() => tasks.filter(FILTERS[filter]), [tasks, filter])
  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((task) => !task.done).length,
      done: tasks.filter((task) => task.done).length,
    }),
    [tasks],
  )

  useEffect(() => {
    if (!undo) return undefined
    const timer = setTimeout(() => setUndo(null), 6000)
    return () => clearTimeout(timer)
  }, [undo])

  const handleAdd = useCallback(
    (title, priority) => {
      addTask(title, priority)
      if (filter === 'done') setFilter('all')
    },
    [addTask, filter],
  )

  const handleDelete = useCallback(
    (task) => {
      const index = tasks.findIndex((item) => item.id === task.id)
      removeTask(task.id)
      setUndo({
        label: `"${truncate(task.title)}" excluída.`,
        restore: () => restoreTask(task, index),
      })
    },
    [tasks, removeTask, restoreTask],
  )

  const handleClearCompleted = useCallback(() => {
    const snapshot = tasks
    clearCompleted()
    setUndo({
      label:
        counts.done === 1
          ? '1 tarefa concluída removida.'
          : `${counts.done} tarefas concluídas removidas.`,
      restore: () => setTasks(snapshot),
    })
  }, [tasks, clearCompleted, counts.done, setTasks])

  const handleReorder = useCallback(
    (newVisible) => {
      const visibleIds = new Set(newVisible.map((task) => task.id))
      let next = 0
      reorderTasks(
        tasks.map((task) => (visibleIds.has(task.id) ? newVisible[next++] : task)),
      )
    },
    [tasks, reorderTasks],
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col gap-6 px-4 py-10 sm:px-6 sm:py-14">
        <ProgressHeader
          total={tasks.length}
          done={counts.done}
          themeAction={<ThemeToggle theme={theme} onToggle={toggleTheme} />}
        />

        <TaskComposer onAdd={handleAdd} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <FilterBar value={filter} onChange={setFilter} counts={counts} />
          <AnimatePresence initial={false}>
            {counts.done > 0 && (
              <motion.button
                key="limpar"
                type="button"
                onClick={handleClearCompleted}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                whileTap={{ scale: 0.95 }}
                transition={springSnappy}
                className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors duration-150 hover:bg-danger-soft hover:text-danger"
              >
                Limpar concluídas
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <main className="flex-1">
          {tasks.length === 0 ? (
            <EmptyState
              title="Nenhuma tarefa ainda"
              description="Adicione a primeira tarefa no campo acima para começar o seu dia."
            />
          ) : visible.length === 0 ? (
            <EmptyState
              title={filter === 'active' ? 'Nenhuma tarefa ativa' : 'Nenhuma tarefa concluída'}
              description={
                filter === 'active'
                  ? 'Tudo resolvido por aqui. Adicione uma nova tarefa quando surgir algo.'
                  : 'Conclua uma tarefa para vê-la aparecer nesta lista.'
              }
              action={
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className="rounded-full border border-line px-4 py-1.5 text-sm text-muted transition-colors duration-150 hover:border-accent/60 hover:text-ink"
                >
                  Ver todas
                </button>
              }
            />
          ) : (
            <Reorder.Group
              as="ul"
              axis="y"
              values={visible}
              onReorder={handleReorder}
              className="flex flex-col gap-2.5"
            >
              <AnimatePresence initial={false} mode="popLayout">
                {visible.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onRename={renameTask}
                    onDelete={handleDelete}
                    onCyclePriority={cyclePriority}
                  />
                ))}
              </AnimatePresence>
            </Reorder.Group>
          )}
        </main>

        <footer className="text-center text-xs text-muted">
          Arraste pela alça para reordenar · clique duas vezes no título para editar
        </footer>

        <AnimatePresence>
          {undo && (
            <UndoToast
              key="undo"
              label={undo.label}
              onUndo={() => {
                undo.restore()
                setUndo(null)
              }}
              onDismiss={() => setUndo(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}