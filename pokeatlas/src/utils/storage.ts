const STORAGE_KEY = "poke-atlas:favorites"

/**
 * Verifica se o localStorage está disponível (pode estar bloqueado,
 * por exemplo em alguns navegadores ou modos restritos).
 */
export function isLocalStorageAvailable(): boolean {
  try {
    const testKey = `${STORAGE_KEY}:test`
    window.localStorage.setItem(testKey, "1")
    window.localStorage.removeItem(testKey)
    return true
  } catch {
    return false
  }
}

/**
 * Lê os favoritos do localStorage.
 * Aceita apenas um array de inteiros positivos; entradas inválidas e
 * duplicadas são ignoradas. Se a leitura ou o parse falharem, retorna
 * lista vazia — a aplicação continua funcionando durante a sessão.
 */
export function loadFavorites(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const uniqueIds = new Set<number>()
    for (const item of parsed) {
      if (typeof item === "number" && Number.isInteger(item) && item > 0) {
        uniqueIds.add(item)
      }
    }
    return [...uniqueIds]
  } catch {
    return []
  }
}

/**
 * Persiste os favoritos como array de IDs numéricos.
 * Retorna false quando a gravação falha (a sessão continua funcionando).
 */
export function saveFavorites(ids: number[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    return true
  } catch {
    return false
  }
}