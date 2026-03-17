/**
 * MovieDetailPage — Página de detalle de película.
 * NFLOX-34, NFLOX-40: useParams, getMovieById, loading/error states.
 */
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById } from "../../services/moviesService.js";
import MovieDetail from "../../components/features/MovieDetail/MovieDetail.jsx";
import "./MovieDetailPage.css";

function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    getMovieById(id)
      .then((data) => {
        setMovie(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err);
        setIsLoading(false);
      });
  }, [id]);

  if (isLoading) {
    return (
      <div className="movie-detail-page__loading" aria-live="polite" aria-busy="true">
        <div className="movie-detail-page__spinner" role="status" aria-label="Cargando película" />
        <p>Cargando...</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="movie-detail-page__error" role="alert">
        <h2>Película no encontrada</h2>
        <p>No pudimos encontrar la película que buscas.</p>
        <button
          className="movie-detail-page__back-btn"
          onClick={() => navigate("/browse")}
        >
          Volver al catálogo
        </button>
      </div>
    );
  }

  return <MovieDetail movie={movie} />;
}

export default MovieDetailPage;
