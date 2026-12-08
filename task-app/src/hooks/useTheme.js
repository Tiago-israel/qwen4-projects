import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'tema.v1'

function readStored() {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || readStored() || 'light',
  )
  // Segue o sistema até o usuário escolher um tema manualmente.
  const [followSystem, setFollowSystem] = useState(() => readStored() === null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.content = theme === 'dark' ? '#181a21' : '#f5f6f8'
  }, [theme])

  useEffect(() => {
    if (!followSystem) return undefined
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (event) => setTheme(event.matches ? 'dark' : 'light')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [followSystem])

  const toggleTheme = useCallback(() => {
    setFollowSystem(false)
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Sem armazenamento: a escolha vale só nesta sessão.
      }
      return next
    })
  }, [])

  return { theme, toggleTheme }
}