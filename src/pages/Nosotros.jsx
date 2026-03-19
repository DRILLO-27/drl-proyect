function Nosotros() {
    return (
        <main
            style={{
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "40px 20px",
                minHeight: "60vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center"
            }}
        >
            <h1 style={{ color: "#2ecc12", marginBottom: "20px" }}>Nosotros</h1>
            <p style={{ fontSize: "1.2rem", maxWidth: "800px", lineHeight: "1.8", color: "#ddd" }}>
                En DRILLOmovies tenemos el compromiso de llevar la magia del cine a tu vida.
                Nacimos con la pasión por contar historias y conectar personas a través de la pantalla grande.
                Nuestro equipo trabaja todos los días para ofrecerte la mejor cartelera, con la más alta
                tecnología en proyección y sonido, para que disfrutes de una experiencia inolvidable.
            </p>
        </main>
    );
}

export default Nosotros;
