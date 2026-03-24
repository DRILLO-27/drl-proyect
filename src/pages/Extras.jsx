import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import extras from "../data/extras.json"

function Extras() {
  const navigate = useNavigate()

  return (
    <main className="movies-grid container">
      {extras.map((extra) => (
        <MovieCard
          key={extra.id}
          title={extra.titulo}
          image={extra.imagen}
          onVerDetalle={() => navigate("/detalle")}
        />
      ))}
    </main>
  )
}

export default Extras
