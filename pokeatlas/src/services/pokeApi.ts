import type {
  Pokemon,
  PokemonIndexEntry,
  PokemonListResponse,
  PokemonTypeResponse,
} from "../types/pokemon"

const BASE_URL = "https://pokeapi.co/api/v2"

/** Limite de requisições simultâneas ao carregar os detalhes de uma página. */
export const DETAIL_CONCURRENCY_LIMIT = 6

/**
 * Extrai o ID numérico de uma URL de recurso Pokémon.
 * Retorna null quando a URL não traz um ID válido — itens assim são
 * ignorados pelo chamador, sem quebrar a aplicação.
 */
export function extractPokemonId(url: string): number | null {
  const match = /\/pokemon\/(\d+)\/?$/.exec(url)
  if (!match || !match[1]) return null
  const id = Number.parseInt(match[1], 10)
  return Number.isInteger(id) && id > 0 ? id : null
}

// ---------------------------------------------------------------------------
// Cache em memória (apenas durante a sessão). Somente respostas bem-sucedidas
// são armazenadas; requisições em andamento para o mesmo recurso são reutilizadas.
// ---------------------------------------------------------------------------

let indexCache: PokemonIndexEntry[] | null = null
let indexInFlight: Promise<PokemonIndexEntry[]> | null = null

const detailsCache = new Map<number, Pokemon>()
const detailsInFlight = new Map<number, Promise<Pokemon>>()

const typeIdsCache = new Map<string, number[]>()
const typeIdsInFlight = new Map<string, Promise<number[]>>()

/**
 * Carrega o índice completo de Pokémon (nomes + URLs), seguindo as páginas
 * `next` até o fim. Não assume um total fixo. O resultado é ordenado pelo ID
 * numérico crescente e itens com URL inválida são ignorados.
 */
export async function fetchPokemonIndex(): Promise<PokemonIndexEntry[]> {
  if (indexCache) return indexCache
  if (indexInFlight) return indexInFlight

  const request = (async () => {
    const entries: PokemonIndexEntry[] = []
    const seenIds = new Set<number>()
    let nextUrl: string | null = `${BASE_URL}/pokemon?limit=100000&offset=0`

    while (nextUrl) {
      const response = await fetch(nextUrl)
      if (!response.ok) {
        throw new Error(`Falha ao carregar o índice de Pokémon (HTTP ${response.status}).`)
      }
      const data = (await response.json()) as PokemonListResponse
      for (const item of data.results) {
        const id = extractPokemonId(item.url)
        if (id === null || seenIds.has(id)) continue
        seenIds.add(id)
        entries.push({ id, name: item.name, url: item.url })
      }
      nextUrl = data.next
    }

    entries.sort((first, second) => first.id - second.id)
    indexCache = entries
    return entries
  })()

  indexInFlight = request
  try {
    return await request
  } finally {
    indexInFlight = null
  }
}

/** Busca os detalhes completos de um Pokémon pelo ID numérico, com cache. */
export async function fetchPokemonById(id: number): Promise<Pokemon> {
  const cached = detailsCache.get(id)
  if (cached) return cached

  const inFlight = detailsInFlight.get(id)
  if (inFlight) return inFlight

  const request = (async () => {
    const response = await fetch(`${BASE_URL}/pokemon/${id}`)
    if (!response.ok) {
      throw new Error(`Falha ao carregar os detalhes do Pokémon #${id} (HTTP ${response.status}).`)
    }
    const data = (await response.json()) as Pokemon
    detailsCache.set(id, data)
    return data
  })()

  detailsInFlight.set(id, request)
  try {
    return await request
  } finally {
    detailsInFlight.delete(id)
  }
}

/** Retorna os detalhes já em cache, sem fazer requisição (ou undefined). */
export function getCachedPokemon(id: number): Pokemon | undefined {
  return detailsCache.get(id)
}

/**
 * Busca os IDs dos Pokémon de um tipo (GET /type/{nome}).
 * Usa apenas a lista `pokemon` da resposta; entradas sem ID válido são ignoradas.
 */
export async function fetchPokemonIdsByType(typeName: string): Promise<number[]> {
  const cached = typeIdsCache.get(typeName)
  if (cached) return cached

  const inFlight = typeIdsInFlight.get(typeName)
  if (inFlight) return inFlight

  const request = (async () => {
    const response = await fetch(`${BASE_URL}/type/${encodeURIComponent(typeName)}`)
    if (!response.ok) {
      throw new Error(`Falha ao carregar os Pokémon do tipo "${typeName}" (HTTP ${response.status}).`)
    }
    const data = (await response.json()) as PokemonTypeResponse
    const ids: number[] = []
    for (const slot of data.pokemon) {
      const id = extractPokemonId(slot.pokemon.url)
      if (id !== null) ids.push(id)
    }
    typeIdsCache.set(typeName, ids)
    return ids
  })()

  typeIdsInFlight.set(typeName, request)
  try {
    return await request
  } finally {
    typeIdsInFlight.delete(typeName)
  }
}

/**
 * Executa uma função assíncrona para cada item limitando o número de
 * requisições simultâneas. Os resultados mantêm a ordem original dos itens.
 */
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  task: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array<R>(items.length)
  let nextIndex = 0

  const workerCount = Math.max(1, Math.min(limit, items.length))
  const workers = Array.from({ length: workerCount }, async () => {
    while (nextIndex < items.length) {
      const currentIndex = nextIndex
      nextIndex += 1
      results[currentIndex] = await task(items[currentIndex], currentIndex)
    }
  })

  await Promise.all(workers)
  return results
}