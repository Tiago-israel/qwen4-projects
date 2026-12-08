const WEEKDAY_NAMES = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado",
] as const

const ISO_LOCAL_PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})/

// Formata a hora local da cidade retornada pela API, sem converter para o fuso do navegador.
export function formatHour(isoLocal: string | null): string | null {
  if (!isoLocal) return null
  const match = ISO_LOCAL_PATTERN.exec(isoLocal)
  if (!match) return null
  return `${match[4]}:${match[5]}`
}

// Extrai a parte de data local "YYYY-MM-DD" retornada pela API.
export function extractLocalDate(isoLocal: string | null): string | null {
  if (!isoLocal) return null
  const match = ISO_DATE_PATTERN.exec(isoLocal)
  return match ? match[0] : null
}

// Nome do dia da semana calculado a partir da data de calendário retornada pela API,
// usando UTC apenas para estabilizar o cálculo (o dia exibido é o da API).
export function formatWeekday(isoDate: string | null): string | null {
  if (!isoDate) return null
  const match = ISO_DATE_PATTERN.exec(isoDate)
  if (!match) return null
  const [, year, month, day] = match
  const utcDate = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
  return WEEKDAY_NAMES[utcDate.getUTCDay()]
}