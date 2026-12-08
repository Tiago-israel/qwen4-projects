import { useCallback, useEffect, useRef, useState } from "react"
import CitySearch from "./components/CitySearch"
import CurrentWeather from "./components/CurrentWeather"
import DailyForecast from "./components/DailyForecast"
import ErrorState from "./components/ErrorState"
import FavoriteCities from "./components/FavoriteCities"
import Header from "./components/Header"
import HourlyForecast from "./components/HourlyForecast"
import LoadingState from "./components/LoadingState"
import WeatherDetails from "./components/WeatherDetails"
import { resolveDefaultCity } from "./services/geocoding"
import { fetchForecast } from "./services/weather"
import { DEFAULT_CITY, DEFAULT_CITY_ID, type City, type FavoriteCity } from "./types/city"
import type { Forecast, TemperatureUnit } from "./types/weather"
import {
  loadFavorites,
  loadLastCity,
  loadTemperatureUnit,
  saveFavorites,
  saveLastCity,
  saveTemperatureUnit,
} from "./utils/storage"
import { getWeatherCondition } from "./utils/weatherCodes"
import { describeRequestError } from "./utils/errors"
import "./styles/app.css"

const FORECAST_ERROR_MESSAGE = "Não foi possível carregar a previsão do tempo."

export default function App() {
  const [selectedCity, setSelectedCity] = useState<City>(() => loadLastCity() ?? DEFAULT_CITY)
  const [temperatureUnit, setTemperatureUnit] = useState<TemperatureUnit>(() =>
    loadTemperatureUnit(),
  )
  const [forecast, setForecast] = useState<Forecast | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorDetail, setErrorDetail] = useState<string | null>(null)
  const [favorites, setFavorites] = useState<FavoriteCity[]>(() => loadFavorites())
  const [favoriteError, setFavoriteError] = useState<string | null>(null)
  const [isResolvingFavorite, setIsResolvingFavorite] = useState(false)
  const [pendingFavoriteCity, setPendingFavoriteCity] = useState<City | null>(null)

  const abortRef = useRef<AbortController | null>(null)
  const requestIdRef = useRef(0)

  const loadForecast = useCallback(
    async (city: City, unit: TemperatureUnit): Promise<void> => {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller
      const requestId = ++requestIdRef.current
      setIsLoading(true)
      setErrorDetail(null)
      setForecast(null)
      try {
        const data = await fetchForecast({
          latitude: city.latitude,
          longitude: city.longitude,
          temperatureUnit: unit,
          signal: controller.signal,
        })
        if (requestId !== requestIdRef.current) return
        setForecast(data)
      } catch (error) {
        if (controller.signal.aborted || requestId !== requestIdRef.current) return
        setErrorDetail(describeRequestError(error))
      } finally {
        if (requestId === requestIdRef.current) {
          setIsLoading(false)
        }
      }
    },
    [],
  )

  // Recarrega apenas quando as coordenadas ou a unidade mudam: favoritar a
  // cidade padrão troca o objeto da seleção sem exigir uma nova consulta.
  useEffect(() => {
    void loadForecast(selectedCity, temperatureUnit)
    return () => {
      abortRef.current?.abort()
    }
  }, [selectedCity.latitude, selectedCity.longitude, temperatureUnit, loadForecast])

  const handleSelectCity = useCallback((city: City): void => {
    setSelectedCity(city)
    saveLastCity(city)
    setFavoriteError(null)
    setPendingFavoriteCity(null)
  }, [])

  const handleToggleFavorite = useCallback(
    async (city: City): Promise<void> => {
      setFavoriteError(null)
      if (favorites.some((favorite) => favorite.id === city.id)) {
        setFavorites((prev) => {
          const next = prev.filter((favorite) => favorite.id !== city.id)
          saveFavorites(next)
          return next
        })
        return
      }
      let cityToAdd: City = city
      if (city.id === DEFAULT_CITY_ID) {
        setIsResolvingFavorite(true)
        try {
          cityToAdd = await resolveDefaultCity()
        } catch (error) {
          setFavoriteError(describeRequestError(error))
          setPendingFavoriteCity(city)
          setIsResolvingFavorite(false)
          return
        }
        setIsResolvingFavorite(false)
        setPendingFavoriteCity(null)
        // Promove a resolução para a seleção atual: coração, chip selecionado
        // e última cidade passam a usar o identificador real da geocodificação.
        setSelectedCity(cityToAdd)
        saveLastCity(cityToAdd)
      }
      setFavorites((prev) => {
        if (prev.some((favorite) => favorite.id === cityToAdd.id)) return prev
        const next = [...prev, cityToAdd]
        saveFavorites(next)
        return next
      })
    },
    [favorites],
  )

  const handleRemoveFavorite = useCallback((city: FavoriteCity): void => {
    setFavorites((prev) => {
      const next = prev.filter((favorite) => favorite.id !== city.id)
      saveFavorites(next)
      return next
    })
  }, [])

  const handleRetryFavorite = useCallback((): void => {
    const cityToRetry = pendingFavoriteCity ?? selectedCity
    void handleToggleFavorite(cityToRetry)
  }, [handleToggleFavorite, pendingFavoriteCity, selectedCity])

  const handleUnitChange = useCallback((unit: TemperatureUnit): void => {
    setTemperatureUnit(unit)
    saveTemperatureUnit(unit)
  }, [])

  const handleRetry = useCallback((): void => {
    void loadForecast(selectedCity, temperatureUnit)
  }, [loadForecast, selectedCity, temperatureUnit])

  const currentCondition = forecast?.current ?? null
  const condition =
    currentCondition === null
      ? null
      : getWeatherCondition(currentCondition.weatherCode, currentCondition.isDay)
  const theme = condition?.category ?? "nublado"
  const isNight = currentCondition?.isDay === false

  return (
    <div className="app" data-theme={theme} data-night={isNight ? "true" : "false"}>
      <Header unit={temperatureUnit} onUnitChange={handleUnitChange} />
      <main className="app-main">
        <CitySearch onSelect={handleSelectCity} />
        <FavoriteCities
          favorites={favorites}
          selectedCityId={selectedCity.id}
          onSelect={handleSelectCity}
          onRemove={handleRemoveFavorite}
          error={favoriteError}
          onRetry={handleRetryFavorite}
          isResolving={isResolvingFavorite}
        />
        {isLoading ? (
          <LoadingState />
        ) : errorDetail !== null ? (
          <ErrorState
            message={FORECAST_ERROR_MESSAGE}
            detail={errorDetail}
            onRetry={handleRetry}
          />
        ) : forecast !== null ? (
          <>
            <CurrentWeather
              city={selectedCity}
              forecast={forecast}
              unit={temperatureUnit}
              isFavorite={favorites.some((favorite) => favorite.id === selectedCity.id)}
              onToggleFavorite={() => void handleToggleFavorite(selectedCity)}
              isResolvingFavorite={isResolvingFavorite}
            />
            <WeatherDetails current={forecast.current} today={forecast.daily[0] ?? null} />
            <HourlyForecast forecast={forecast} />
            <DailyForecast forecast={forecast} />
          </>
        ) : null}
      </main>
      <footer className="app-footer">
        <p>
          Dados meteorológicos:{" "}
          <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">
            Open-Meteo
          </a>
        </p>
      </footer>
    </div>
  )
}