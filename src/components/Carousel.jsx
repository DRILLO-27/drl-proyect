import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import "../styles/Carousel.css"

function Carousel({ movies }) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const navigate = useNavigate()

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
    }

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + movies.length) % movies.length)
    }

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [movies.length])

    if (!movies || movies.length === 0) return null

    const currentMovie = movies[currentIndex]

    return (
        <div className="carousel-container">
            {/* Background Image Setup */}
            <div
                className="carousel-background"
                style={{ backgroundImage: `url(${currentMovie.imagen})` }}
            >
                <div className="carousel-overlay"></div>
            </div>

            <div className="carousel-content">
                <div className="carousel-info">
                    <span className="carousel-badge">Destacado</span>
                    <h1 className="carousel-title">{currentMovie.titulo}</h1>
                    <p className="carousel-description">{currentMovie.descripcion}</p>
                    <div className="carousel-actions">
                        <button
                            className="carousel-btn-primary"
                            onClick={() => navigate('/detalle', { state: { pelicula: currentMovie } })}
                        >
                            Ver Detalles
                        </button>
                    </div>
                </div>

                <div className="carousel-poster-wrapper">
                    <img
                        src={currentMovie.imagen}
                        alt={currentMovie.titulo}
                        className="carousel-poster"
                    />
                </div>
            </div>

            <div className="carousel-controls">
                <button className="carousel-arrow" onClick={handlePrev}>
                    &#10094;
                </button>
                <div className="carousel-indicators">
                    {movies.map((_, index) => (
                        <span
                            key={index}
                            className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
                            onClick={() => setCurrentIndex(index)}
                        ></span>
                    ))}
                </div>
                <button className="carousel-arrow" onClick={handleNext}>
                    &#10095;
                </button>
            </div>
        </div>
    )
}

export default Carousel
