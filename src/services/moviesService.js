/**
 * moviesService — Funciones de acceso a datos de películas.
 * NFLOX-37: getAllMovies, getMovieById, getFeaturedMovies, getMoviesByGenre
 */
import { MOVIES } from "../data/movies.js";
import { fakeRequest } from "./api.js";

/**
 * Obtiene todas las películas disponibles.
 * @returns {Promise<Array>}
 */
export function getAllMovies() {
  return fakeRequest(MOVIES);
}

/**
 * Obtiene una película por su id.
 * @param {number|string} id
 * @returns {Promise<Object>}
 */
export function getMovieById(id) {
  const movie = MOVIES.find((m) => m.id === Number(id));
  return fakeRequest(movie ?? null);
}

/**
 * Obtiene la película marcada como destacada (featured).
 * @returns {Promise<Object>}
 */
export function getFeaturedMovies() {
  const featured = MOVIES.find((m) => m.featured) ?? MOVIES[0];
  return fakeRequest(featured);
}

/**
 * Obtiene películas filtradas por género.
 * @param {string} genre
 * @returns {Promise<Array>}
 */
export function getMoviesByGenre(genre) {
  const filtered = MOVIES.filter((m) => m.genre === genre);
  return fakeRequest(filtered);
}
