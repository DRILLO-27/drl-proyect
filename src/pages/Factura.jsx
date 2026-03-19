function Factura() {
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
            <h1 style={{ color: "#2ecc12", marginBottom: "30px" }}>Factura electrónica</h1>
            <div style={{ fontSize: "1.1rem", lineHeight: "1.8", color: "#ddd" }}>
                <p style={{ marginBottom: "20px" }}>
                    Estimado cliente, si usted requiere comprobante fiscal (CFDI) de sus compras realizadas en DRILLOmovies (boletos, alimentos o membresías), lea atentamente la siguiente información:
                </p>
                <ul style={{ paddingLeft: "20px", marginBottom: "20px" }}>
                    <li style={{ marginBottom: "10px" }}>Deberá contar con su ticket de compra, el cual incluye un código de facturación (compuesto por 15 caracteres) localizado en la parte inferior.</li>
                    <li style={{ marginBottom: "10px" }}>Tiene hasta 30 días naturales después de su compra para tramitar su factura electrónica a través de este portal.</li>
                    <li style={{ marginBottom: "10px" }}>Asegúrese de tener a la mano su Constancia de Situación Fiscal (RFC) para ingresar sus datos correctamente y cumplir con el estándar CFDI 4.0.</li>
                </ul>
                <p style={{ fontStyle: "italic", color: "#aaa" }}>
                    Para asistencia facturando boletos corporativos o problemas con la plataforma de facturación, contáctenos vía nuestra línea de atención telefónica señalada en la parte inferior de la página.
                </p>
            </div>
        </main>
    );
}

export default Factura;
