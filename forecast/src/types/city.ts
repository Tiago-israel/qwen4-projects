export interface City {
  id: number
  name: string
  admin1?: string
  country?: string
  latitude: number
  longitude: number
}

export type FavoriteCity = City

export const DEFAULT_CITY_ID = 0

export const DEFAULT_CITY: City = {
  id: DEFAULT_CITY_ID,
  name: "Juiz de Fora",
  admin1: "Minas Gerais",
  country: "Brasil",
  latitude: -21.7642,
  longitude: -43.3503,
}