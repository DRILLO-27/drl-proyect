import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Cartelera from "./pages/Cartelera"
import Alimentos from "./pages/Alimentos"
import Extras from "./pages/Extras"
import Detalle from "./pages/Detalle"
import Nosotros from "./pages/Nosotros"
import Terminos from "./pages/Terminos"
import Factura from "./pages/Factura"

function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main style={{ flex: "1 0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cartelera" element={<Cartelera />} />
          <Route path="/alimentos" element={<Alimentos />} />
          <Route path="/extras" element={<Extras />} />
          <Route path="/detalle" element={<Detalle />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/terminos" element={<Terminos />} />
          <Route path="/factura" element={<Factura />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App