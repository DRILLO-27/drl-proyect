import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import peliculasCartelera from "../data/cartelera.json"

function Cartelera() {
  const navigate = useNavigate()

  return (
    <main className="movies-grid container">
      {peliculasCartelera.map((pelicula) => (
        <MovieCard
          key={pelicula.id}
          title={pelicula.titulo}
          image={pelicula.imagen}
          onVerDetalle={() => navigate('/detalle', { state: { pelicula } })}
        />
      ))}
    </main>
  )
}

export default Cartelera