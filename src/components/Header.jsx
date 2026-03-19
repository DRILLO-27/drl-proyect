import { useNavigate } from "react-router-dom"

function Header() {
  const navigate = useNavigate()

  return (
    <header
      style={{
        width: "100%",
        boxSizing: "border-box",
        backgroundColor: "#36c216"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 24px",
          maxWidth: "1400px",
          margin: "0 auto"
        }}
      >
        <h1 style={{ margin: 0 }}>DRILLOmovies</h1>

        <nav
          style={{
            display: "flex",
            gap: "24px"
          }}
        >
          <button onClick={() => navigate("/")}>
            Inicio
          </button>

          <button onClick={() => navigate("/cartelera")}>
            Cartelera
          </button>

          <button onClick={() => navigate("/alimentos")}>
            Alimentos
          </button>

          <button onClick={() => navigate("/extras")}>
            Extras
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
