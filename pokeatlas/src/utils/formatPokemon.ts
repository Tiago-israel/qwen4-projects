const NUMBER_FORMAT = new Intl.NumberFormat("pt-BR")

/**
 * Formata o número do Pokémon com zeros à esquerda (25 → "025").
 * Números com mais de três dígitos não são cortados (100001 → "100001").
 */
export function formatPokemonNumber(id: number): string {
  return String(id).padStart(3, "0")
}

/**
 * Transforma nomes da API em uma apresentação legível, preservando o nome
 * original para requisições (esta função é apenas visual):
 * "mr-mime" → "Mr Mime", "sirfetch'd" → "Sirfetch'd".
 */
export function formatPokemonName(name: string): string {
  return name
    .split(/[-.\s]+/)
    .filter((part) => part.length > 0)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ")
}

/**
 * Converte a altura da API (decímetros) para metros, em pt-BR.
 * Exemplo: height 7 → "0,7 m". Valor ausente → "--".
 */
export function formatHeight(height: number | null | undefined): string {
  if (typeof height !== "number" || !Number.isFinite(height)) return "--"
  return `${NUMBER_FORMAT.format(height / 10)} m`
}

/**
 * Converte o peso da API (hectogramas) para quilogramas, em pt-BR.
 * Exemplo: weight 69 → "6,9 kg". Valor ausente → "--".
 */
export function formatWeight(weight: number | null | undefined): string {
  if (typeof weight !== "number" || !Number.isFinite(weight)) return "--"
  return `${NUMBER_FORMAT.format(weight / 10)} kg`
}

/** Formata um valor numérico de estatística; ausente → "--". */
export function formatStatValue(value: number | null | undefined): string {
  if (typeof value !== "number" || !Number.isFinite(value)) return "--"
  return NUMBER_FORMAT.format(value)
}