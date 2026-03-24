import { useState } from "react"
import { useLocation } from "react-router-dom"

function Detalle() {
  const location = useLocation()
  const pelicula = location.state?.pelicula

  const [nombre, setNombre] = useState("")
  const [cantidadBoletos, setCantidadBoletos] = useState(1)
  const [mensaje, setMensaje] = useState("")

  if (!pelicula) {
    return (
      <main style={{ padding: "24px", textAlign: "center" }}>
        <h2>No hay película seleccionada 🎬</h2>
        <p>Selecciona una película desde Home o Cartelera</p>
      </main>
    )
  }

  function manejarCompra(e) {
    e.preventDefault()

    setMensaje(
      `Gracias ${nombre}, compraste ${cantidadBoletos} boleto(s) para ${pelicula.titulo}`
    )

    setNombre("")
    setCantidadBoletos(1)
  }

  return (
    <main className="container" style={{ maxWidth: "800px" }}>
      <h2>{pelicula.titulo}</h2>

      <img
        src={pelicula.imagen}
        alt={pelicula.titulo}
        style={{
          width: "100%",
          borderRadius: "12px",
          marginBottom: "16px"
        }}
      />

      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        {pelicula.descripcion}
      </p>

      <hr style={{ margin: "24px 0" }} />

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