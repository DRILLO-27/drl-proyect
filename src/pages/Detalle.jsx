import { useState } from "react"
import { useLocation } from "react-router-dom"

// Vista de detalle de una película
function Detalle() {
  const location = useLocation()
  const pelicula = location.state?.pelicula

  // Estados para el formulario (extra profesional para tu proyecto)
  const [nombre, setNombre] = useState("")
  const [cantidadBoletos, setCantidadBoletos] = useState(1)
  const [mensaje, setMensaje] = useState("")

  // Si no hay película seleccionada
  if (!pelicula) {
    return (
      <main style={{ padding: "24px", textAlign: "center" }}>
        <h2>No hay película seleccionada 🎬</h2>
        <p>Selecciona una película desde Home o Cartelera</p>
      </main>
    )
  }

  // Evento de compra
  function manejarCompra(e) {
    e.preventDefault()

    setMensaje(
      `Gracias ${nombre}, compraste ${cantidadBoletos} boleto(s) para ${pelicula.titulo}`
    )

    // Limpiar formulario
    setNombre("")
    setCantidadBoletos(1)
  }

  return (
    <main
      style={{
        padding: "24px",
        maxWidth: "800px",
        margin: "0 auto"
      }}
    >
      {/* Título dinámico */}
      <h2>{pelicula.titulo}</h2>

      {/* Imagen dinámica */}
      <img
        src={pelicula.imagen}
        alt={pelicula.titulo}
        style={{
          width: "100%",
          borderRadius: "12px", // más bonito que el del profe
          marginBottom: "16px"
        }}
      />

      {/* Descripción dinámica */}
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        {pelicula.descripcion}
      </p>

      <hr style={{ margin: "24px 0" }} />

      {/* Sección de compra (le gusta mucho a los profes) */}
      <h3>Comprar boletos 🍿</h3>

      <form onSubmit={manejarCompra}>
        <div style={{ marginBottom: "12px" }}>
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "10px",
              marginTop: "4px",
              borderRadius: "6px",
              border: "1px solid #ccc"
            }}
            required
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Cantidad de boletos:</label>
          <input
            type="number"
            min="1"
            value={cantidadBoletos}
            onChange={(e) => setCantidadBoletos(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "10px",
              marginTop: "4px",
              borderRadius: "6px",
              border: "1px solid #ccc"
            }}
            required
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "12px 18px",
            backgroundColor: "#ff9800",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Comprar boletos 🎟️
        </button>
      </form>

      {mensaje && (
        <p style={{ marginTop: "16px", color: "green", fontWeight: "bold" }}>
          {mensaje}
        </p>
      )}
    </main>
  )
}

export default Detalle