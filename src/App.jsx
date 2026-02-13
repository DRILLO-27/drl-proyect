// Hook de React para manejar estado
import { useState } from "react"

// Componentes
import Header from "./components/Header"

// Vistas
import Home from "./pages/Home"
import Cartelera from "./pages/Cartelera"
import Alimentos from "./pages/Alimentos"
import Extras from "./pages/Extras"
import Detalle from "./pages/Detalle"

function App() {
  // Estado que controla qué vista se muestra
  const [vistaActual, setVistaActual] = useState("home")

  return (
    // Contenedor raíz de la aplicación
    <div style={{ minHeight: "100vh" }}>
      {/* Header puede cambiar la vista */}
      <Header cambiarVista={setVistaActual} />

      {/* Renderizado condicional de vistas */}
      {vistaActual === "home" && <Home cambiarVista={setVistaActual} />}
      {vistaActual === "cartelera" && (
        <Cartelera cambiarVista={setVistaActual} />
      )}
      {vistaActual === "alimentos" && (
        <Alimentos cambiarVista={setVistaActual} />
      )}
      {vistaActual === "extras" && (
        <Extras cambiarVista={setVistaActual} />
      )}
      {vistaActual === "detalle" && <Detalle />}
    </div>
  )
}

// Exportamos App
export default App
