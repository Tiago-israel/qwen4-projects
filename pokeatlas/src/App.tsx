import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import Header from "./components/Header"
import SearchFilters from "./components/SearchFilters"
import PokemonGrid from "./components/PokemonGrid"
import PokemonDetailsDialog from "./components/PokemonDetailsDialog"
import Pagination from "./components/Pagination"
import LoadingState from "./components/LoadingState"
import ErrorState from "./components/ErrorState"
import EmptyState from "./components/EmptyState"
import {
  DETAIL_CONCURRENCY_LIMIT,
  fetchPokemonById,
  fetchPokemonIdsByType,
  fetchPokemonIndex,
  mapWithConcurrency,
} from "./services/pokeApi"
import { loadFavorites, saveFavorites } from "./utils/storage"
import type { Pokemon, PokemonIndexEntry } from "./types/pokemon"

const PAGE_SIZE = 24

type IndexStatus = "loading" | "ready" | "error"
type TypeStatus = "idle" | "loading" | "ready" | "error"

interface TypeState {
  status: TypeStatus
  ids: number[]
}

export default function App() {
  // ------------------------------------------------------------------
  // Catálogo: índice de nomes/URLs carregado na inicialização.
  // ------------------------------------------------------------------
  const [index, setIndex] = useState<PokemonIndexEntry[]>([])
  const [indexStatus, setIndexStatus] = useState<IndexStatus>("loading")
  const indexRequestId = useRef(0)

  const loadIndex = useCallback(() => {
    const requestId = indexRequestId.current + 1
    indexRequestId.current = requestId
    setIndexStatus("loading")

    fetchPokemonIndex()
      .then((entries) => {
        // Respostas antigas não substituem as mais recentes.
        if (requestId !== indexRequestId.current) return
        setIndex(entries)
        setIndexStatus("ready")
      })
      .catch(() => {
        if (requestId !== indexRequestId.current) return
        setIndexStatus("error")
      })
  }, [])

  useEffect(() => {
    loadIndex()
  }, [loadIndex])

  // ------------------------------------------------------------------
  // Filtros: busca submetida, tipo selecionado e "somente favoritos".
  // ------------------------------------------------------------------
  const [searchInput, setSearchInput] = useState("")
  const [submittedQuery, setSubmittedQuery] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [page, setPage] = useState(1)

  const handleSearchSubmit = useCallback(() => {
    setSubmittedQuery(searchInput.trim())
    setPage(1)
  }, [searchInput])

  const handleTypeChange = useCallback((value: string) => {
    setSelectedType(value)
    setPage(1)
  }, [])

  const handleToggleOnlyFavorites = useCallback(() => {
    setOnlyFavorites((previous) => !previous)
    setPage(1)
  }, [])

  const handleClearFilters = useCallback(() => {
    setSearchInput("")
    setSubmittedQuery("")
    setSelectedType("")
    setOnlyFavorites(false)
    setPage(1)
  }, [])

  // ------------------------------------------------------------------
  // Pokémon do tipo selecionado (endpoint /type/{nome}), com erro próprio.
  // ------------------------------------------------------------------
  const [typeState, setTypeState] = useState<TypeState>({ status: "idle", ids: [] })
  const [typeRetryToken, setTypeRetryToken] = useState(0)
  const typeRequestId = useRef(0)

  useEffect(() => {
    if (selectedType === "") {
      typeRequestId.current += 1 // invalida requisição em andamento
      setTypeState({ status: "idle", ids: [] })
      return
    }

    const requestId = typeRequestId.current + 1
    typeRequestId.current = requestId
    setTypeState((previous) => ({ status: "loading", ids: previous.ids }))

    fetchPokemonIdsByType(selectedType)
      .then((ids) => {
        if (requestId !== typeRequestId.current) return
        setTypeState({ status: "ready", ids })
      })
      .catch(() => {
        if (requestId !== typeRequestId.current) return
        setTypeState({ status: "error", ids: [] })
      })
  }, [selectedType, typeRetryToken])

  // ------------------------------------------------------------------
  // Favoritos: persistidos em localStorage (poke-atlas:favorites).
  // ------------------------------------------------------------------
  const [favorites, setFavorites] = useState<number[]>(() => loadFavorites())
  const [favoritesPersisted, setFavoritesPersisted] = useState(true)
  const skipFirstSave = useRef(true)

  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false
      return
    }
    setFavoritesPersisted(saveFavorites(favorites))
  }, [favorites])

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    )
  }, [])

  // ------------------------------------------------------------------
  // Resultados filtrados: busca + tipo + favoritos, sobre o catálogo
  // completo (não apenas a página visível). Já ordenados por ID crescente.
  // ------------------------------------------------------------------
  const favoritesSet = useMemo(() => new Set(favorites), [favorites])

  const filteredEntries = useMemo(() => {
    if (indexStatus !== "ready") return []

    let entries = index
    const query = submittedQuery.trim().toLowerCase()

    if (query !== "") {
      if (/^\d+$/.test(query)) {
        // Busca composta apenas por dígitos → ID numérico exato.
        const exactId = Number.parseInt(query, 10)
        entries = entries.filter((entry) => entry.id === exactId)
      } else {
        // Busca por trecho do nome, sem diferenciar maiúsculas/minúsculas.
        entries = entries.filter((entry) => entry.name.includes(query))
      }
    }

    if (selectedType !== "" && typeState.status === "ready") {
      const typeIds = new Set(typeState.ids)
      entries = entries.filter((entry) => typeIds.has(entry.id))
    }

    if (onlyFavorites) {
      entries = entries.filter((entry) => favoritesSet.has(entry.id))
    }

    return entries
  }, [index, indexStatus, submittedQuery, selectedType, typeState, onlyFavorites, favoritesSet])

  // ------------------------------------------------------------------
  // Paginação: 24 por página, aplicada depois de todos os filtros.
  // ------------------------------------------------------------------
  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)

  // Se uma alteração (ex.: remover favorito) tornar a página atual inválida,
  // volta para a última página disponível.
  useEffect(() => {
    if (page !== safePage) setPage(safePage)
  }, [page, safePage])

  const pageEntries = useMemo(
    () => filteredEntries.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredEntries, safePage],
  )

  // Ao trocar de página, a tela volta ao topo (a paginação fica abaixo da
  // grade) para os novos resultados ficarem visíveis. Movimento reduzido
  // faz o corte na hora.
  const goToPreviousPage = useCallback(() => {
    setPage(Math.max(1, safePage - 1))
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
  }, [safePage])

  const goToNextPage = useCallback(() => {
    setPage(Math.min(totalPages, safePage + 1))
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
  }, [safePage, totalPages])

  // ------------------------------------------------------------------
  // Detalhes somente da página atual, em paralelo (máx. 6 requisições).
  // Falha de um item não esconde os demais; requisições antigas são
  // descartadas por identificador de requisição.
  // ------------------------------------------------------------------
  const [details, setDetails] = useState<Record<number, Pokemon | undefined>>({})
  const [failedDetailIds, setFailedDetailIds] = useState<ReadonlySet<number>>(new Set())
  const detailsRequestId = useRef(0)

  useEffect(() => {
    if (pageEntries.length === 0) return

    const requestId = detailsRequestId.current + 1
    detailsRequestId.current = requestId

    void mapWithConcurrency(pageEntries, DETAIL_CONCURRENCY_LIMIT, async (entry) => {
      try {
        const pokemon = await fetchPokemonById(entry.id)
        if (requestId !== detailsRequestId.current) return
        setDetails((previous) => ({ ...previous, [entry.id]: pokemon }))
        setFailedDetailIds((previous) => {
          if (!previous.has(entry.id)) return previous
          const next = new Set(previous)
          next.delete(entry.id)
          return next
        })
      } catch {
        if (requestId !== detailsRequestId.current) return
        setFailedDetailIds((previous) => {
          if (previous.has(entry.id)) return previous
          const next = new Set(previous)
          next.add(entry.id)
          return next
        })
      }
    })
  }, [pageEntries])

  // Nova tentativa individual: refaz apenas a requisição que falhou.
  const retryDetail = useCallback((id: number) => {
    setFailedDetailIds((previous) => {
      if (!previous.has(id)) return previous
      const next = new Set(previous)
      next.delete(id)
      return next
    })
    fetchPokemonById(id)
      .then((pokemon) => setDetails((previous) => ({ ...previous, [id]: pokemon })))
      .catch(() => {
        setFailedDetailIds((previous) => {
          const next = new Set(previous)
          next.add(id)
          return next
        })
      })
  }, [])

  // ------------------------------------------------------------------
  // Modal de detalhes: abre com os detalhes já carregados quando possível
  // e devolve o foco ao elemento de origem ao fechar.
  // ------------------------------------------------------------------
  const [modalPokemonId, setModalPokemonId] = useState<number | null>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const openDetails = useCallback((id: number) => {
    openerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    setModalPokemonId(id)
  }, [])

  const closeDetails = useCallback(() => {
    setModalPokemonId(null)
    const opener = openerRef.current
    openerRef.current = null
    if (opener && document.contains(opener)) opener.focus()
  }, [])

  // ------------------------------------------------------------------
  // Renderização
  // ------------------------------------------------------------------
  const typeIsLoading = selectedType !== "" && typeState.status === "loading"
  const typeIsError = selectedType !== "" && typeState.status === "error"
  const resultsReady =
    indexStatus === "ready" && (selectedType === "" || typeState.status === "ready")
  const resultsCount = filteredEntries.length
  const countLabel =
    resultsCount === 1 ? "1 Pokémon encontrado" : `${resultsCount} Pokémon encontrados`

  return (
    <div className="app">
      <Header favoritesCount={favorites.length} />

      <main className="app__main">
        {!favoritesPersisted && (
          <p className="app__storage-warning" role="status">
            Não foi possível salvar os favoritos neste navegador; eles podem não ser mantidos ao
            recarregar a página.
          </p>
        )}

        <SearchFilters
          searchInput={searchInput}
          onSearchInputChange={setSearchInput}
          onSearchSubmit={handleSearchSubmit}
          selectedType={selectedType}
          onTypeChange={handleTypeChange}
          onlyFavorites={onlyFavorites}
          onToggleOnlyFavorites={handleToggleOnlyFavorites}
          onClearFilters={handleClearFilters}
        />

        {indexStatus === "loading" && <LoadingState />}

        {indexStatus === "error" && (
          <ErrorState
            message="Não foi possível carregar o catálogo de Pokémon."
            onRetry={loadIndex}
          />
        )}

        {indexStatus === "ready" && typeIsError && (
          <ErrorState
            message="Não foi possível carregar os Pokémon deste tipo."
            onRetry={() => setTypeRetryToken((token) => token + 1)}
          />
        )}

        {indexStatus === "ready" && typeIsLoading && (
          <LoadingState message="Carregando Pokémon do tipo selecionado..." />
        )}

        {indexStatus === "ready" && resultsReady && !typeIsLoading && !typeIsError && (
          resultsCount === 0 ? (
            onlyFavorites && favorites.length === 0 ? (
              <EmptyState variant="no-favorites" />
            ) : (
              <EmptyState variant="no-results" onClearFilters={handleClearFilters} />
            )
          ) : (
            <>
              <div className="results">
                <h2 className="results__title">Explore os Pokémon</h2>
                <div className="results__summary" aria-live="polite">
                  <p className="results__count">{countLabel}</p>
                  <p className="results__page">
                    Página {safePage} de {totalPages}
                  </p>
                </div>
              </div>

              <PokemonGrid
                entries={pageEntries}
                details={details}
                failedIds={failedDetailIds}
                favorites={favoritesSet}
                onOpenDetails={openDetails}
                onToggleFavorite={toggleFavorite}
                onRetry={retryDetail}
              />

              <Pagination
                page={safePage}
                totalPages={totalPages}
                onPrevious={goToPreviousPage}
                onNext={goToNextPage}
              />
            </>
          )
        )}
      </main>

      <footer className="app__footer">
        <p>
          Dados fornecidos pela{" "}
          <a href="https://pokeapi.co/" className="app__footer-link">
            PokéAPI
          </a>
          .
        </p>
      </footer>

      {modalPokemonId !== null && (
        <PokemonDetailsDialog
          pokemonId={modalPokemonId}
          pokemon={details[modalPokemonId]}
          isFavorite={favoritesSet.has(modalPokemonId)}
          onToggleFavorite={toggleFavorite}
          onClose={closeDetails}
        />
      )}
    </div>
  )
}