// Tipos compartilhados para as respostas da PokéAPI usadas pelo PokéAtlas.
// Campos que a API pode retornar nulos/ausentes são refletidos aqui.

/** Recurso com apenas nome e URL, como a PokéAPI retorna em listas. */
export interface NamedApiResource {
  name: string
  url: string
}

/** Entrada do índice local de Pokémon (nome/URL com ID numérico extraído). */
export interface PokemonIndexEntry {
  id: number
  name: string
  url: string
}

/** Resposta de GET /pokemon (índice paginado). */
export interface PokemonListResponse {
  count: number
  next: string | null
  previous: string | null
  results: NamedApiResource[]
}

/** Um slot de tipo de um Pokémon (ex.: Pikachu tem "electric" no slot 1). */
export interface PokemonTypeSlot {
  slot: number
  type: NamedApiResource
}

/** Habilidade do Pokémon; `is_hidden` indica habilidade oculta. */
export interface PokemonAbility {
  is_hidden: boolean
  ability: NamedApiResource
}

/** Estatística base (hp, attack, defense etc.). */
export interface PokemonStat {
  base_stat: number
  stat: NamedApiResource
}

/** Uma versão de sprite; os campos podem ser nulos. */
export interface PokemonSpriteVersion {
  front_default: string | null
  [version: string]: string | null
}

export interface PokemonSprites {
  front_default: string | null
  other?: Record<string, PokemonSpriteVersion> | null
}

/** Resposta completa de GET /pokemon/{id ou nome}. */
export interface Pokemon {
  id: number
  name: string
  height: number
  weight: number
  types: PokemonTypeSlot[]
  abilities: PokemonAbility[]
  stats: PokemonStat[]
  sprites: PokemonSprites | null
}

/** Resposta de GET /type/{nome} — só a lista `pokemon` é utilizada. */
export interface PokemonTypeResponse {
  name: string
  pokemon: {
    slot: number
    pokemon: NamedApiResource
  }[]
}