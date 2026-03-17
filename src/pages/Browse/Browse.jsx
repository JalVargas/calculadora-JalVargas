/**
 * Browse — Página principal con HeroBanner y MovieRows por género.
 * NFLOX-33, NFLOX-39: datos reales del hook useMovies.
 */
import useMovies from "../../hooks/useMovies.js";
import HeroBanner from "../../components/features/HeroBanner/HeroBanner.jsx";
import MovieRow from "../../components/features/MovieRow/MovieRow.jsx";
import { GENRES } from "../../data/movies.js";
import "./Browse.css";

function Browse() {
  const { movies, featuredMovie, isLoading, error, refetch } = useMovies();

  if (isLoading) {
    return (
      <div className="browse__loading" aria-live="polite" aria-busy="true">
        <div className="browse__spinner" role="status" aria-label="Cargando películas" />
        <p>Cargando...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="browse__error" role="alert">
        <p>Ocurrió un error al cargar las películas.</p>
        <button onClick={refetch} className="browse__retry-btn">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="browse">
      <HeroBanner movie={featuredMovie} />

      <div className="browse__rows">
        {/* Fila con todas las películas */}
        <MovieRow title="Tendencias" movies={movies} />

        {/* Filas por género */}
        {GENRES.map((genre) => {
          const genreMovies = movies.filter((m) => m.genre === genre);
          return (
            <MovieRow key={genre} title={genre} movies={genreMovies} />
          );
        })}
      </div>
    </div>
  );
}

export default Browse;
