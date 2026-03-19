import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"

// Vista de alimentos del cine
function Alimentos() {
  const navigate = useNavigate()

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "16px",
        padding: "16px"
      }}
    >
      <MovieCard
        title="Palomitas"
        image="https://www.gastrolabweb.com/u/fotografias/m/2021/2/19/f685x385-8867_46560_5050.jpg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Nachos con queso"
        image="https://static.cinepolis.com/promociones/trivias/promocion-tostitos/Content/img/img-nachos.png"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Hot Dog"
        image="https://cuponassets.cuponatic-latam.com/backendMx/uploads/imagenes_descuentos/112483/218bf61b45d80144849fc7674c00e3a004ffcbcb.XL2.jpg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Refresco"
        image="https://www.diarioelindependiente.mx/uploads/2025/09/17575971291811e.jpg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Combo Familiar"
        image="https://blob.tusbuenasnoticias.com/images/2025/04/11/cuales-son-lo-combos-para-compartir-en-cinepolis-y-sus-precios-en-2025-24a758cd-focus-0-0-825-625.webp"
        onVerDetalle={() => navigate("/detalle")}
      />
    </main>
  )
}

export default Alimentos
