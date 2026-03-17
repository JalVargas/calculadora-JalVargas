/**
 * MovieRow — Fila horizontal de películas con scroll y botones prev/next.
 * NFLOX-28, NFLOX-45: scroll horizontal, navegación, responsive.
 */
import { useRef } from "react";
import MovieCard from "../MovieCard/MovieCard.jsx";
import "./MovieRow.css";

/**
 * @param {{ title: string, movies: Array }} props
 */
function MovieRow({ title, movies }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (!rowRef.current) return;
    const amount = rowRef.current.offsetWidth * 0.75;
    rowRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (!movies || movies.length === 0) return null;

  return (
    <section className="movie-row" aria-label={`Categoría: ${title}`}>
      <h2 className="movie-row__title">{title}</h2>
      <div className="movie-row__wrapper">
        <button
          className="movie-row__btn movie-row__btn--left"
          onClick={() => scroll("left")}
          aria-label="Desplazar a la izquierda"
        >
          &#8249;
        </button>
        <div className="movie-row__container" ref={rowRef} role="list">
          {movies.map((movie) => (
            <div key={movie.id} role="listitem">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
        <button
          className="movie-row__btn movie-row__btn--right"
          onClick={() => scroll("right")}
          aria-label="Desplazar a la derecha"
        >
          &#8250;
        </button>
      </div>
    </section>
  );
}

export default MovieRow;
