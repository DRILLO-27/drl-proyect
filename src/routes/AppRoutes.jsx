import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Cartelera from "../pages/Cartelera"
import Alimentos from "../pages/Alimentos"
import Extras from "../pages/Extras"
import Detalle from "../pages/Detalle"
import Nosotros from "../pages/Nosotros"
import Terminos from "../pages/Terminos"
import Factura from "../pages/Factura"

function AppRoutes() {
  return (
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
  )
}

export default AppRoutes
