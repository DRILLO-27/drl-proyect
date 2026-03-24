import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import alimentos from "../data/alimentos.json"

function Alimentos() {
  const navigate = useNavigate()

  return (
    <main className="movies-grid container">
      {alimentos.map((alimento) => (
        <MovieCard
          key={alimento.id}
          title={alimento.titulo}
          image={alimento.imagen}
          onVerDetalle={() => navigate("/detalle")}
        />
      ))}
    </main>
  )
}

export default Alimentos
