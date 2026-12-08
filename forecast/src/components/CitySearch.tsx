import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react"
import { Search } from "lucide-react"
import { searchCities } from "../services/geocoding"
import type { City } from "../types/city"
import { describeRequestError } from "../utils/errors"
import SearchResults from "./SearchResults"

type SearchStatus = "idle" | "loading" | "success" | "no-results" | "error"

interface CitySearchProps {
  onSelect: (city: City) => void
}

const MIN_TERM_LENGTH = 2
const SEARCH_DEBOUNCE_MS = 300

export default function CitySearch({ onSelect }: CitySearchProps) {
  const [term, setTerm] = useState("")
  const [status, setStatus] = useState<SearchStatus>("idle")
  const [results, setResults] = useState<City[]>([])
  const [validationMessage, setValidationMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const lastTermRef = useRef("")
  const abortRef = useRef<AbortController | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const debounceRef = useRef<number | null>(null)

  // A lista permanece visível durante o novo carregamento para evitar piscar
  // a cada tecla digitada.
  const resultsVisible = results.length > 0 && (status === "success" || status === "loading")

  useEffect(() => {
    return () => {
      cancelPendingSearch()
      abortRef.current?.abort()
    }
  }, [])

  // Clique fora da seção fecha a lista de resultados.
  useEffect(() => {
    if (!resultsVisible) return
    function handlePointerDown(event: MouseEvent): void {
      const section = sectionRef.current
      if (section === null || !section.contains(event.target as Node)) {
        closeResults()
      }
    }
    document.addEventListener("mousedown", handlePointerDown)
    return () => {
      document.removeEventListener("mousedown", handlePointerDown)
    }
  }, [resultsVisible])

  // Mantém a opção ativa visível dentro da lista rolável.
  useEffect(() => {
    const active = activeIndex !== null ? results[activeIndex] : undefined
    if (!active) return
    document.getElementById(`city-option-${active.id}`)?.scrollIntoView({ block: "nearest" })
  }, [activeIndex, results])

  function cancelPendingSearch(): void {
    if (debounceRef.current !== null) {
      window.clearTimeout(debounceRef.current)
      debounceRef.current = null
    }
  }

  function closeResults(): void {
    cancelPendingSearch()
    abortRef.current?.abort()
    setResults([])
    setStatus("idle")
    setActiveIndex(null)
  }

  // Busca em tempo de digitação com debounce; abaixo do mínimo, limpa tudo.
  function handleTermChange(value: string): void {
    setTerm(value)
    setActiveIndex(null)
    cancelPendingSearch()
    const trimmed = value.trim()
    if (trimmed.length < MIN_TERM_LENGTH) {
      abortRef.current?.abort()
      setResults([])
      setStatus("idle")
      setValidationMessage(null)
      setErrorMessage(null)
      return
    }
    setValidationMessage(null)
    debounceRef.current = window.setTimeout(() => {
      debounceRef.current = null
      void runSearch(trimmed)
    }, SEARCH_DEBOUNCE_MS)
  }

  async function runSearch(rawTerm: string): Promise<void> {
    const trimmed = rawTerm.trim()
    if (trimmed.length < MIN_TERM_LENGTH) {
      abortRef.current?.abort()
      setValidationMessage(`Digite pelo menos ${MIN_TERM_LENGTH} caracteres para buscar.`)
      setErrorMessage(null)
      setResults([])
      setStatus("idle")
      setActiveIndex(null)
      return
    }
    setValidationMessage(null)
    setErrorMessage(null)
    setStatus("loading")
    setActiveIndex(null)
    lastTermRef.current = trimmed
    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller
    try {
      const cities = await searchCities(trimmed, controller.signal)
      if (controller.signal.aborted) return
      setResults(cities)
      setStatus(cities.length > 0 ? "success" : "no-results")
    } catch (error) {
      if (controller.signal.aborted) return
      setResults([])
      setStatus("error")
      setErrorMessage(describeRequestError(error))
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    cancelPendingSearch()
    void runSearch(term)
  }

  function handleRetry(): void {
    void runSearch(lastTermRef.current)
  }

  function handleSelect(city: City): void {
    closeResults()
    onSelect(city)
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key === "Escape") {
      if (resultsVisible) {
        event.preventDefault()
        closeResults()
      }
      return
    }
    if (!resultsVisible) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex((prev) => (prev === null ? 0 : Math.min(prev + 1, results.length - 1)))
      return
    }
    if (event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex((prev) =>
        prev === null ? results.length - 1 : Math.max(prev - 1, 0),
      )
      return
    }
    if (event.key === "Enter" && activeIndex !== null) {
      event.preventDefault()
      handleSelect(results[activeIndex])
    }
  }

  return (
    <section className="city-search" ref={sectionRef}>
      <form className="search-form" role="search" onSubmit={handleSubmit}>
        <label className="search-label" htmlFor="city-search-input">
          Buscar cidade
        </label>
        <div className="search-controls">
          <input
            id="city-search-input"
            className="search-input"
            type="search"
            role="combobox"
            aria-expanded={resultsVisible}
            aria-controls="city-search-results"
            aria-autocomplete="list"
            aria-activedescendant={
              activeIndex !== null && results[activeIndex] !== undefined
                ? `city-option-${results[activeIndex].id}`
                : undefined
            }
            placeholder="Busque uma cidade"
            value={term}
            onChange={(event) => handleTermChange(event.target.value)}
            onKeyDown={handleInputKeyDown}
            autoComplete="off"
          />
          <button type="submit" className="search-button" disabled={status === "loading"}>
            <Search className="button-icon" aria-hidden="true" />
            {status === "loading" ? "Buscando…" : "Buscar"}
          </button>
        </div>
      </form>
      <div className="search-status" role="status" aria-live="polite">
        {validationMessage !== null && (
          <p className="search-message search-message--error">{validationMessage}</p>
        )}
        {status === "loading" && <p className="search-message">Buscando cidades…</p>}
        {status === "error" && errorMessage !== null && (
          <div className="search-message search-message--error">
            <p className="search-message-text">{errorMessage}</p>
            <button type="button" className="link-button" onClick={handleRetry}>
              Tentar novamente
            </button>
          </div>
        )}
        {status === "no-results" && (
          <p className="search-message">Nenhuma cidade encontrada. Tente outro nome.</p>
        )}
        {status === "success" && results.length > 0 && (
          <p className="search-message">
            {results.length === 1 ? "1 cidade encontrada." : `${results.length} cidades encontradas.`}
          </p>
        )}
      </div>
      {resultsVisible && (
        <SearchResults
          cities={results}
          activeIndex={activeIndex}
          onSelect={handleSelect}
          onActiveChange={setActiveIndex}
        />
      )}
    </section>
  )
}