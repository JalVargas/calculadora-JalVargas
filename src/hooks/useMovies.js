/**
 * useMovies — Custom hook para fetch y cache de películas.
 * NFLOX-38: estados loading, error, refetch.
 */
import { useState, useEffect, useCallback } from "react";
import { getAllMovies, getFeaturedMovies } from "../services/moviesService.js";

/**
 * @returns {{
 *   movies: Array,
 *   featuredMovie: Object|null,
 *   isLoading: boolean,
 *   error: Error|null,
 *   refetch: () => void
 * }}
 */
function useMovies() {
  const [movies, setMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovies = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [allMovies, featured] = await Promise.all([
        getAllMovies(),
        getFeaturedMovies(),
      ]);
      setMovies(allMovies);
      setFeaturedMovie(featured);
    } catch (err) {
      setError(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return { movies, featuredMovie, isLoading, error, refetch: fetchMovies };
}

export default useMovies;
