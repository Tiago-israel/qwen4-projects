import type { TemperatureUnit } from "../types/weather"

interface HeaderProps {
  unit: TemperatureUnit
  onUnitChange: (unit: TemperatureUnit) => void
}

export default function Header({ unit, onUnitChange }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="header-brand">
        <h1 className="app-title">Clima Agora</h1>
        <p className="app-subtitle">Acompanhe o tempo em qualquer lugar</p>
      </div>
      <div className="unit-toggle" role="group" aria-label="Unidade de temperatura">
        <button
          type="button"
          className={`unit-button${unit === "celsius" ? " unit-button--active" : ""}`}
          aria-pressed={unit === "celsius"}
          onClick={() => onUnitChange("celsius")}
        >
          °C
        </button>
        <button
          type="button"
          className={`unit-button${unit === "fahrenheit" ? " unit-button--active" : ""}`}
          aria-pressed={unit === "fahrenheit"}
          onClick={() => onUnitChange("fahrenheit")}
        >
          °F
        </button>
      </div>
    </header>
  )
}