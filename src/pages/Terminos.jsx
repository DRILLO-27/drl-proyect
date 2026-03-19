function Terminos() {
    return (
        <main
            style={{
                maxWidth: "1000px",
                margin: "0 auto",
                padding: "60px 20px",
                minHeight: "60vh",
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                alignItems: "flex-start",
                textAlign: "left"
            }}
        >
            <h1 style={{ color: "#2ecc12", marginBottom: "30px" }}>Términos y condiciones</h1>
            <div style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#ddd" }}>
                <p style={{ marginBottom: "20px" }}>
                    Bienvenido a DRILLOmovies. Al acceder y utilizar este sitio web, usted acepta estar sujeto a los siguientes términos y condiciones de uso.
                </p>
                <p style={{ marginBottom: "20px" }}>
                    <strong>1. Uso de la plataforma:</strong>
                    <br />
                    Nuestra plataforma está destinada a la consulta de cartelera, compra de boletos y visualización de promociones. Cualquier uso fraudulento o automatizado de nuestro sistema de compra está estrictamente prohibido.
                </p>
                <p style={{ marginBottom: "20px" }}>
                    <strong>2. Reembolsos y cambios:</strong>
                    <br />
                    No se aceptan cambios ni devoluciones una vez que la transacción de compra de boletos haya sido procesada y confirmada, a excepción de fallas técnicas de la plataforma o suspensión de la función por parte del cine.
                </p>
                <p>
                    Si no está de acuerdo con estos términos, le rogamos que se abstenga de utilizar nuestros servicios para evitar cualquier inconveniente.
                </p>
            </div>
        </main>
    );
}

export default Terminos;
