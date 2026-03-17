/**
 * MovieCard — Tarjeta de película con hover effect e info expandida.
 * NFLOX-27, NFLOX-49: lazy loading, hover scale + info.
 */
import { useNavigate } from "react-router-dom";
import "./MovieCard.css";

/**
 * @param {{ movie: Object, onClick?: Function }} props
 */
function MovieCard({ movie, onClick }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (onClick) {
      onClick(movie);
    } else {
      navigate(`/browse/${movie.id}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <article
      className="movie-card"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles de ${movie.title}`}
    >
      <div className="movie-card__image-wrapper">
        <img
          src={movie.poster}
          alt={movie.title}
          className="movie-card__image"
          loading="lazy"
          width={300}
          height={450}
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
        <div className="movie-card__image-fallback" aria-hidden="true">
          {movie.title.charAt(0)}
        </div>
      </div>
      <div className="movie-card__overlay" aria-hidden="true">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="movie-card__year">{movie.year}</span>
          <span className="movie-card__rating">★ {movie.rating}</span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
