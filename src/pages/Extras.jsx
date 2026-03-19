import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"

// Vista de extras del cine (dulces y adicionales)
function Extras() {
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
        title="Promociones"
        image="https://upload.wikimedia.org/wikipedia/commons/7/70/Chocolate_%28blue_background%29.jpg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Membresías"
        image="https://storage.googleapis.com/e-object-409003.firebasestorage.app/digital-transformation-argentine-cinema-model-e62ru8ds.jpg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Preventas"
        image="https://cdn-3.expansion.mx/dims4/default/f8cb863/2147483647/strip/true/crop/1182x666+1+0/resize/1200x676!/format/webp/quality/60/?url=https:%2F%2Fcdn-3.expansion.mx%2F2d%2F2e%2Ff3d1061242dc8f098fed8ef16505%2Fingresos-cine-mexicano-taquillas-2023.jpeg"
        onVerDetalle={() => navigate("/detalle")}
      />

      <MovieCard
        title="Formatos especiales"
        image="https://decine21.com/images/merchandising-cines.jpg#joomlaImage:/local-images/merchandising-cines.jpg?width=1200&height=800"
        onVerDetalle={() => navigate("/detalle")}
      />
    </main>
  )
}

export default Extras
