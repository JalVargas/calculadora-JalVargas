/**
 * MovieDetail — Vista detallada de una película.
 * NFLOX-30: backdrop, info completa, géneros como badges, botón volver.
 */
import { useNavigate } from "react-router-dom";
import "./MovieDetail.css";

/**
 * @param {{ movie: Object }} props
 */
function MovieDetail({ movie }) {
  const navigate = useNavigate();

  if (!movie) return null;

  return (
    <article className="movie-detail">
      {/* Backdrop */}
      <div
        className="movie-detail__backdrop"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
        role="img"
        aria-label={`Imagen de fondo de ${movie.title}`}
      >
        <div className="movie-detail__backdrop-overlay" />
      </div>

      {/* Content */}
      <div className="movie-detail__content">
        <button
          className="movie-detail__back"
          onClick={() => navigate(-1)}
          aria-label="Volver a la página anterior"
        >
          ← Volver
        </button>

        <div className="movie-detail__info">
          <h1 className="movie-detail__title">{movie.title}</h1>

          <div className="movie-detail__meta">
            <span className="movie-detail__rating" aria-label={`Rating ${movie.rating}`}>
              ★ {movie.rating}
            </span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>

          <div className="movie-detail__genres" aria-label="Géneros">
            <span className="movie-detail__badge">{movie.genre}</span>
          </div>

          <p className="movie-detail__description">{movie.description}</p>

          <button
            className="movie-detail__play-btn"
            aria-label={`Reproducir ${movie.title}`}
          >
            ▶ Reproducir
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieDetail;
