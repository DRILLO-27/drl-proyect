import { useState } from "react"
import { useNavigate } from "react-router-dom"
import MovieCard from "../components/MovieCard"
import Carousel from "../components/Carousel"
import peliculas from "../detalles.json"

function Home() {
  const navigate = useNavigate()

  // Interacción dinámica extra (mostrar/ocultar descripción)
  const [mostrarDescripcion, setMostrarDescripcion] = useState(false)

  return (
    <main
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
        padding: "20px"
      }}
    >
      {/* SECCIÓN PRINCIPAL CON EL CARRUSEL */}
      <Carousel movies={peliculas} />

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "50px",
        marginBottom: "30px"
      }}>
        <h2 style={{ fontSize: "2rem", fontWeight: "700" }}>Explorar Catálogo</h2>
        <button
          onClick={() => setMostrarDescripcion(!mostrarDescripcion)}
          style={{
            padding: "10px 20px",
            borderRadius: "30px",
            border: "1px solid rgba(255,255,255,0.2)",
            background: "linear-gradient(135deg, #1f1f1f, #2a2a2a)",
            color: "white",
            cursor: "pointer",
            fontWeight: "600",
            transition: "all 0.3s ease",
            boxShadow: mostrarDescripcion ? "0 0 15px rgba(255,255,255,0.2)" : "none"
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.borderColor = '#2ecc12'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; }}
        >
          {mostrarDescripcion ? "Ocultar descripciones" : "Ver descripciones"}
        </button>
      </div>

      {/* GRID DE PELÍCULAS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: "35px",
        paddingBottom: "50px"
      }}>
        {peliculas.map((pelicula) => (
          <div key={pelicula.id} style={{ display: "flex", flexDirection: "column" }}>
            <MovieCard
              title={pelicula.titulo}
              image={pelicula.imagen}
              onVerDetalle={() => navigate('/detalle', { state: { pelicula } })}
            />

            {/* Contenido dinámico (descripción) */}
            {mostrarDescripcion && (
              <div style={{
                marginTop: "15px",
                padding: "15px",
                background: "rgba(255, 255, 255, 0.05)",
                borderRadius: "12px",
                borderLeft: "4px solid #2ecc12",
                animation: "fadeIn 0.4s ease-out"
              }}>
                <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: "1.5", color: "#ddd" }}>
                  {pelicula.descripcion}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}

export default Home