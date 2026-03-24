import AppRoutes from "./routes/AppRoutes"
import Header from "./components/Header"
import Footer from "./components/Footer"

function App() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main style={{ flex: "1 0 auto" }}>
        <AppRoutes />
      </main>

      <Footer />
    </div>
  )
}

export default App