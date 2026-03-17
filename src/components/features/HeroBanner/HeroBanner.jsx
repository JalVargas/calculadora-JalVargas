/**
 * HeroBanner — Banner principal con película destacada.
 * NFLOX-29, NFLOX-46: backdrop, gradiente, botones, responsive.
 */
import { useNavigate } from "react-router-dom";
import "./HeroBanner.css";

/**
 * @param {{ movie: Object }} props
 */
function HeroBanner({ movie }) {
  const navigate = useNavigate();

  if (!movie) return null;

  return (
    <section
      className="hero-banner"
      style={{ backgroundImage: `url(${movie.backdrop})` }}
      aria-label={`Película destacada: ${movie.title}`}
    >
      <div className="hero-banner__overlay" aria-hidden="true" />
      <div className="hero-banner__content">
        <h1 className="hero-banner__title">{movie.title}</h1>
        <p className="hero-banner__description">{movie.description}</p>
        <div className="hero-banner__meta" aria-label="Información de la película">
          <span className="hero-banner__rating" aria-label={`Rating: ${movie.rating}`}>
            ★ {movie.rating}
          </span>
          <span className="hero-banner__year">{movie.year}</span>
          <span className="hero-banner__duration">{movie.duration}</span>
        </div>
        <div className="hero-banner__actions">
          <button
            className="hero-banner__btn hero-banner__btn--play"
            onClick={() => navigate(`/browse/${movie.id}`)}
            aria-label={`Reproducir ${movie.title}`}
          >
            ▶ Reproducir
          </button>
          <button
            className="hero-banner__btn hero-banner__btn--info"
            onClick={() => navigate(`/browse/${movie.id}`)}
            aria-label={`Más información sobre ${movie.title}`}
          >
            ℹ Más info
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
