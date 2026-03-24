import { useNavigate } from "react-router-dom"

function Header() {
  const navigate = useNavigate()

  return (
    <header className="navbar">
      <h1 className="logo" style={{ margin: 0 }}>DRILLOmovies</h1>

      <nav className="nav-links">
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
    </header>
  )
}

export default Header
