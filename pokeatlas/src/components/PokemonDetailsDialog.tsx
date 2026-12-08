import { useCallback, useEffect, useRef, useState } from "react"
import type { CSSProperties, MouseEvent } from "react"
import { Heart, RotateCcw, X } from "lucide-react"
import PokemonImage from "./PokemonImage"
import PokemonTypes from "./PokemonTypes"
import PokemonStats from "./PokemonStats"
import { fetchPokemonById } from "../services/pokeApi"
import {
  formatHeight,
  formatPokemonName,
  formatPokemonNumber,
  formatWeight,
} from "../utils/formatPokemon"
import { getTypeInfo } from "../utils/pokemonTypes"
import type { Pokemon } from "../types/pokemon"

interface PokemonDetailsDialogProps {
  pokemonId: number
  /** Detalhes já carregados (cache da sessão). Se indisponíveis, o modal busca. */
  pokemon: Pokemon | undefined
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
  onClose: () => void
}

type DialogStatus = "loading" | "ready" | "error"

/**
 * Modal de detalhes com o elemento nativo <dialog> e showModal():
 * armadilha de foco, tecla Escape para fechar e conteúdo atrás do modal
 * protegido. O foco é devolvido ao elemento de origem pelo componente App.
 */
export default function PokemonDetailsDialog({
  pokemonId,
  pokemon,
  isFavorite,
  onToggleFavorite,
  onClose,
}: PokemonDetailsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeNotifiedRef = useRef(false)
  const onCloseRef = useRef(onClose)

  const [status, setStatus] = useState<DialogStatus>(pokemon ? "ready" : "loading")
  const [details, setDetails] = useState<Pokemon | null>(pokemon ?? null)
  const [retryToken, setRetryToken] = useState(0)
  const [isClosing, setIsClosing] = useState(false)
  const isClosingRef = useRef(false)
  const closeTimerRef = useRef<number | null>(null)

  // Mantém a referência do callback de fechamento atualizada.
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Trava o scroll da página atrás enquanto o modal está aberto: o viewport
  // vaza overflow hidden e a posição é restaurada ao fechar. O salto de layout
  // quando a barra some é evitado pelo scrollbar-gutter em global.css.
  // O cleanup roda na desmontagem, que só acontece com o modal fechado.
  useEffect(() => {
    const html = document.documentElement
    const previousOverflow = html.style.overflow
    const scrollY = window.scrollY
    html.style.overflow = "hidden"
    return () => {
      html.style.overflow = previousOverflow
      window.scrollTo(0, scrollY)
    }
  }, [])

  // Solicitação de fechamento (botão, backdrop ou Escape): reproduz uma saída
  // rápida antes de fechar de fato. Com movimento reduzido, fecha na hora.
  const requestClose = useCallback(() => {
    const dialog = dialogRef.current
    if (!dialog) {
      onCloseRef.current()
      return
    }
    if (isClosingRef.current) return
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) {
      dialog.close()
      return
    }
    isClosingRef.current = true
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      dialog.close()
    }, 180)
  }, [])

  // Abre o modal com showModal() e move o foco para dentro. O evento "close"
  // notifica o App uma única vez (cobre botão, tecla Escape e clique no
  // backdrop). O cleanup NÃO chama dialog.close(): na desmontagem o elemento
  // sai do DOM (e do top layer); fechar aqui dispararia o evento "close" e,
  // com o StrictMode do desenvolvimento (efeitos executados duas vezes), o
  // modal fecharia sozinho logo após abrir.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      if (closeNotifiedRef.current) return
      closeNotifiedRef.current = true
      onCloseRef.current()
    }
    dialog.addEventListener("close", handleClose)
    // Assume o Escape para poder reproduzir a animação de saída antes de fechar.
    const handleCancel = (event: Event) => {
      event.preventDefault()
      requestClose()
    }
    dialog.addEventListener("cancel", handleCancel)
    if (!dialog.open) dialog.showModal()
    dialog.focus()

    return () => {
      dialog.removeEventListener("close", handleClose)
      dialog.removeEventListener("cancel", handleCancel)
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current)
      }
    }
    // requestClose é estável (useCallback com deps []).
  }, [])

  // Garante os detalhes: usa os já carregados ou busca pelo ID
  // (com cache em memória). Falha permite nova tentativa; fechar funciona em
  // qualquer estado.
  useEffect(() => {
    if (pokemon) {
      setDetails(pokemon)
      setStatus("ready")
      return
    }

    let cancelled = false
    setStatus("loading")
    fetchPokemonById(pokemonId)
      .then((data) => {
        if (cancelled) return
        setDetails(data)
        setStatus("ready")
      })
      .catch(() => {
        if (cancelled) return
        setDetails(null)
        setStatus("error")
      })

    return () => {
      cancelled = true
    }
  }, [pokemon, pokemonId, retryToken])

  // Clique no backdrop (fora do conteúdo) também fecha o modal.
  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) {
      requestClose()
    }
  }

  const displayName = details
    ? formatPokemonName(details.name)
    : `Pokémon #${formatPokemonNumber(pokemonId)}`
  // Cores dos tipos do Pokémon para o gradiente de fundo do modal
  // (--type-a / --type-b; um tipo único repete a cor em b).
  const colorOf = (name: string | undefined) =>
    name ? getTypeInfo(name).color : "#94a3b8"
  const dialogStyle = {
    "--type-a": colorOf(details?.types[0]?.type.name),
    "--type-b": colorOf(details?.types[1]?.type.name ?? details?.types[0]?.type.name),
  } as CSSProperties

  return (
    <dialog
      ref={dialogRef}
      className={`details-dialog${isClosing ? " details-dialog--closing" : ""}`}
      style={dialogStyle}
      aria-labelledby={details ? "details-dialog-title" : undefined}
      aria-label={details ? undefined : `Detalhes de ${displayName}`}
      tabIndex={-1}
      onClick={handleDialogClick}
    >
      <button
        type="button"
        className="details-dialog__close"
        aria-label="Fechar detalhes"
        onClick={requestClose}
      >
        <X aria-hidden="true" />
      </button>

      {status === "loading" && (
        <div className="details-dialog__loading" role="status">
          <span className="pokeball pokeball--loading" aria-hidden="true" />
          <p>Carregando detalhes...</p>
        </div>
      )}

      {status === "error" && (
        <div className="details-dialog__error" role="alert">
          <p>Não foi possível carregar os detalhes deste Pokémon.</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setRetryToken((token) => token + 1)}
          >
            <RotateCcw aria-hidden="true" />
            Tentar novamente
          </button>
        </div>
      )}

      {status === "ready" && details && (
        <>
          <header className="details-dialog__header">
            <PokemonImage pokemon={details} size="dialog" />
            <div className="details-dialog__identity">
              <p className="details-dialog__number">#{formatPokemonNumber(details.id)}</p>
              <h2 className="details-dialog__title" id="details-dialog-title">
                {formatPokemonName(details.name)}
              </h2>
              <PokemonTypes types={details.types} />
            </div>
          </header>

          <div className="details-dialog__body">
            <dl className="details-dialog__measures">
              <div>
                <dt>Altura</dt>
                <dd>{formatHeight(details.height)}</dd>
              </div>
              <div>
                <dt>Peso</dt>
                <dd>{formatWeight(details.weight)}</dd>
              </div>
            </dl>

            <section className="details-dialog__section" aria-labelledby="abilities-title">
              <h3 id="abilities-title">Habilidades</h3>
              {details.abilities.length === 0 ? (
                <p className="details-dialog__missing">--</p>
              ) : (
                <ul className="abilities-list">
                  {details.abilities.map((entry) => (
                    <li key={entry.ability.name}>
                      {formatPokemonName(entry.ability.name)}
                      {entry.is_hidden && (
                        <span className="abilities-list__hidden">Oculta</span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="details-dialog__section" aria-labelledby="stats-title">
              <h3 id="stats-title">Estatísticas base</h3>
              <PokemonStats stats={details.stats} />
            </section>

            <button
              type="button"
              className={`btn btn--favorite${isFavorite ? " btn--favorite--active" : ""}`}
              onClick={() => onToggleFavorite(details.id)}
            >
              <Heart aria-hidden="true" />
              {isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
            </button>
          </div>
        </>
      )}
    </dialog>
  )
}