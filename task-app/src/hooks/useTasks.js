import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'tarefas.v1'

const NEXT_PRIORITY = { baixa: 'media', media: 'alta', alta: 'baixa' }

const now = Date.now()
const SEED_TASKS = [
  { id: 'semente-1', title: 'Revisar a proposta do cliente', done: false, priority: 'alta', createdAt: now - 86_400_000 },
  { id: 'semente-2', title: 'Responder e-mails pendentes', done: false, priority: 'media', createdAt: now - 43_200_000 },
  { id: 'semente-3', title: 'Agendar a consulta médica', done: true, priority: 'baixa', createdAt: now - 3_600_000 },
]

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed.map((task) => ({ priority: 'media', ...task }))
    }
  } catch {
    // Dados corrompidos ou indisponíveis: começa do zero.
  }
  return SEED_TASKS
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      // Sem armazenamento disponível: o app continua funcionando em memória.
    }
  }, [tasks])

  const addTask = useCallback((title, priority = 'media') => {
    setTasks((current) => [
      { id: crypto.randomUUID(), title, done: false, priority, createdAt: Date.now() },
      ...current,
    ])
  }, [])

  const toggleTask = useCallback((id) => {
    setTasks((current) => current.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }, [])

  const renameTask = useCallback((id, title) => {
    setTasks((current) => current.map((t) => (t.id === id ? { ...t, title } : t)))
  }, [])

  const removeTask = useCallback((id) => {
    setTasks((current) => current.filter((t) => t.id !== id))
  }, [])

  const restoreTask = useCallback((task, index) => {
    setTasks((current) => {
      const next = [...current]
      next.splice(Math.min(Math.max(index, 0), next.length), 0, task)
      return next
    })
  }, [])

  const clearCompleted = useCallback(() => {
    setTasks((current) => current.filter((t) => !t.done))
  }, [])

  const reorderTasks = useCallback((next) => setTasks(next), [])

  const cyclePriority = useCallback((id) => {
    setTasks((current) =>
      current.map((t) =>
        t.id === id ? { ...t, priority: NEXT_PRIORITY[t.priority ?? 'media'] } : t,
      ),
    )
  }, [])

  return {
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
  }
}