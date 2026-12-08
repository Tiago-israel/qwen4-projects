import { createRoot } from "react-dom/client"
import App from "./App"
import ErrorBoundary from "./components/ErrorBoundary"
import "./styles/global.css"

const root = document.getElementById("root")

if (!root) {
  throw new Error("Não foi possível encontrar o elemento #root.")
}

createRoot(root).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
)