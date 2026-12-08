import { useEffect, useId, useRef, useState } from "react"
import type { CSSProperties, FocusEvent, KeyboardEvent, MouseEvent } from "react"
import { Check, ChevronDown } from "lucide-react"
import { TYPE_FILTER_OPTIONS, getTypeInfo } from "../utils/pokemonTypes"

interface TypeOption {
  value: string
  label: string
}

/** "Todos os tipos" + os 18 tipos centralizados em utils/pokemonTypes. */
const OPTIONS: TypeOption[] = [
  { value: "", label: "Todos os tipos" },
  ...TYPE_FILTER_OPTIONS,
]

interface TypeSelectProps {
  value: string
  onChange: (value: string) => void
}

/**
 * Select customizado para a seleção de tipos.
 *
 * Padrão acessível de listbox: o foco permanece no gatilho e a opção ativa é
 * anunciada por `aria-activedescendant`. Teclado completo (setas, Home/End,
 * Enter/Espaço, Escape), navegação por primeira letra, clique fora fecha e a
 * lista entra com animação discreta (respeitando prefers-reduced-motion).
 */
export default function TypeSelect({ value, onChange }: TypeSelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const typeaheadRef = useRef<{ query: string; lastKeyAt: number }>({
    query: "",
    lastKeyAt: 0,
  })

  const baseId = useId()
  const listboxId = `${baseId}-listbox`
  const optionId = (index: number) => `${baseId}-option-${index}`

  const selectedIndex = Math.max(
    0,
    OPTIONS.findIndex((option) => option.value === value),
  )
  const selectedLabel = OPTIONS[selectedIndex].label
  const selectedColor = value === "" ? null : getTypeInfo(value).color

  function openList() {
    setActiveIndex(selectedIndex)
    setOpen(true)
  }

  function commitSelection(index: number) {
    onChange(OPTIONS[index].value)
    setOpen(false)
  }

  // Fecha ao clicar para fora do componente.
  useEffect(() => {
    if (!open) return

    function handlePointerDown(event: globalThis.PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("pointerdown", handlePointerDown)
    return () => document.removeEventListener("pointerdown", handlePointerDown)
  }, [open])

  // Mantém a opção ativa visível dentro da lista rolável.
  useEffect(() => {
    if (!open) return
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" })
  }, [activeIndex, open])

  // Navegação por primeira letra (como no select nativo).
  function navigateByLetter(letter: string) {
    const now = performance.now()
    if (now - typeaheadRef.current.lastKeyAt > 500) {
      typeaheadRef.current.query = ""
    }
    typeaheadRef.current.lastKeyAt = now
    typeaheadRef.current.query += letter.toLowerCase()
    const matchIndex = OPTIONS.findIndex((option) =>
      option.label.toLowerCase().startsWith(typeaheadRef.current.query),
    )
    if (matchIndex >= 0) setActiveIndex(matchIndex)
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault()
        if (!open) {
          openList()
        } else if (event.key === "ArrowDown") {
          setActiveIndex((index) => (index + 1) % OPTIONS.length)
        } else {
          setActiveIndex((index) => (index - 1 + OPTIONS.length) % OPTIONS.length)
        }
        break
      case "Enter":
      case " ":
        event.preventDefault()
        if (open) commitSelection(activeIndex)
        else openList()
        break
      case "Home":
      case "End":
        if (!open) break
        event.preventDefault()
        setActiveIndex(event.key === "Home" ? 0 : OPTIONS.length - 1)
        break
      case "Escape":
        if (open) {
          event.preventDefault()
          setOpen(false)
        }
        break
      default:
        if (
          open &&
          event.key.length === 1 &&
          !event.ctrlKey &&
          !event.metaKey &&
          !event.altKey
        ) {
          navigateByLetter(event.key)
        }
    }
  }

  // Cliques gerados por teclado (detail 0) já são tratados no keydown;
  // aqui só o clique de mouse alterna a abertura.
  function handleTriggerClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) return
    if (open) setOpen(false)
    else openList()
  }

  // Se o foco sai completamente do componente, fecha a lista.
  function handleTriggerBlur(event: FocusEvent<HTMLButtonElement>) {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
      setOpen(false)
    }
  }

  return (
    <div className="type-select" ref={rootRef}>
      <button
        type="button"
        id="type-filter"
        className="type-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-activedescendant={open ? optionId(activeIndex) : undefined}
        aria-labelledby="type-filter-label type-filter-value"
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
        onBlur={handleTriggerBlur}
      >
        {selectedColor && (
          <span
            className="type-select__dot"
            style={{ "--type-color": selectedColor } as CSSProperties}
            aria-hidden="true"
          />
        )}
        <span className="type-select__value" id="type-filter-value">
          {selectedLabel}
        </span>
        <ChevronDown aria-hidden="true" className="type-select__chevron" />
      </button>

      {open && (
        <ul className="type-select__list" id={listboxId} role="listbox" ref={listRef}>
          {OPTIONS.map((option, index) => {
            const isSelected = index === selectedIndex
            const isActive = index === activeIndex
            const color = option.value === "" ? null : getTypeInfo(option.value).color
            const style = color ? ({ "--type-color": color } as CSSProperties) : undefined
            return (
              <li
                key={option.value}
                id={optionId(index)}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                className={`type-select__option${isActive ? " is-active" : ""}${
                  isSelected ? " is-selected" : ""
                }`}
                style={style}
                // Evita que o mousedown tire o foco do gatilho (o que fecharia
                // a lista antes do clique completar a seleção).
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => commitSelection(index)}
                onMouseEnter={() => setActiveIndex(index)}
              >
                {color && <span className="type-select__dot" aria-hidden="true" />}
                <span className="type-select__option-label">{option.label}</span>
                {isSelected && <Check aria-hidden="true" className="type-select__check" />}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}