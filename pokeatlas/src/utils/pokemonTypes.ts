import { formatPokemonName } from "./formatPokemon"

/** Informação visual de um tipo: nome em português e cor base. */
export interface TypeInfo {
  /** Nome exibido na interface (português brasileiro). */
  label: string
  /** Cor base usada em etiquetas e detalhes (hex). */
  color: string
}

/** Cor neutra usada quando a API retorna um tipo fora do mapa. */
const NEUTRAL_COLOR = "#64748b"

/**
 * Mapa centralizado: nome usado pela API → rótulo em português + cor.
 * Centraliza tradução, cor visual e nome de requisição dos 18 tipos.
 */
export const TYPE_INFO: Record<string, TypeInfo> = {
  normal: { label: "Normal", color: "#a8a878" },
  fire: { label: "Fogo", color: "#f08030" },
  water: { label: "Água", color: "#6890f0" },
  electric: { label: "Elétrico", color: "#f8d030" },
  grass: { label: "Planta", color: "#78c850" },
  ice: { label: "Gelo", color: "#98d8d8" },
  fighting: { label: "Lutador", color: "#c03028" },
  poison: { label: "Venenoso", color: "#a040a0" },
  ground: { label: "Terrestre", color: "#e0c068" },
  flying: { label: "Voador", color: "#a890f0" },
  psychic: { label: "Psíquico", color: "#f85888" },
  bug: { label: "Inseto", color: "#a8b820" },
  rock: { label: "Pedra", color: "#b8a038" },
  ghost: { label: "Fantasma", color: "#705898" },
  dragon: { label: "Dragão", color: "#7038f8" },
  dark: { label: "Sombrio", color: "#705848" },
  steel: { label: "Aço", color: "#b8b8d0" },
  fairy: { label: "Fada", color: "#ee99ac" },
}

/** Opções ordenadas do filtro de tipo ("Todos os tipos" é adicionada pelo componente). */
export const TYPE_FILTER_OPTIONS: { value: string; label: string }[] = Object.entries(TYPE_INFO).map(
  ([value, info]) => ({ value, label: info.label }),
)

/**
 * Retorna a informação visual de um tipo vindo da API.
 * Tipos fora do mapa ganham nome legível e cor neutra — nunca quebram o componente.
 */
export function getTypeInfo(apiName: string): TypeInfo {
  const info: TypeInfo | undefined = TYPE_INFO[apiName]
  if (info) return info
  return { label: formatPokemonName(apiName), color: NEUTRAL_COLOR }
}