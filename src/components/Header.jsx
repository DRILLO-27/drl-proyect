function Header({ cambiarVista }) {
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
          <button onClick={() => cambiarVista("home")}>
            Inicio
          </button>

          <button onClick={() => cambiarVista("cartelera")}>
            Cartelera
          </button>

          <button onClick={() => cambiarVista("alimentos")}>
            Alimentos
          </button>

          <button onClick={() => cambiarVista("extras")}>
            Extras
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
