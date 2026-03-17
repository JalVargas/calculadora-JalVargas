/**
 * Tests unitarios para el hook useMovies.
 * NFLOX-53
 */
import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import useMovies from "../hooks/useMovies.js";
import * as moviesService from "../services/moviesService.js";

vi.mock("../services/moviesService.js");

const MOCK_MOVIES = [
  { id: 1, title: "Movie A", genre: "Action", featured: true },
  { id: 2, title: "Movie B", genre: "Drama", featured: false },
];

beforeEach(() => {
  vi.clearAllMocks();
  moviesService.getAllMovies.mockResolvedValue(MOCK_MOVIES);
  moviesService.getFeaturedMovies.mockResolvedValue(MOCK_MOVIES[0]);
});

describe("useMovies", () => {
  it("inicia con isLoading true", () => {
    const { result } = renderHook(() => useMovies());
    expect(result.current.isLoading).toBe(true);
  });

  it("carga movies y featuredMovie correctamente", async () => {
    const { result } = renderHook(() => useMovies());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.movies).toEqual(MOCK_MOVIES);
    expect(result.current.featuredMovie).toEqual(MOCK_MOVIES[0]);
    expect(result.current.error).toBeNull();
  });

  it("expone función refetch", async () => {
    const { result } = renderHook(() => useMovies());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(typeof result.current.refetch).toBe("function");
  });

  it("refetch vuelve a cargar los datos", async () => {
    const { result } = renderHook(() => useMovies());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(moviesService.getAllMovies).toHaveBeenCalledTimes(1);

    await act(async () => {
      result.current.refetch();
    });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(moviesService.getAllMovies).toHaveBeenCalledTimes(2);
  });

  it("maneja errores y establece error state", async () => {
    const mockError = new Error("API error");
    moviesService.getAllMovies.mockRejectedValue(mockError);

    const { result } = renderHook(() => useMovies());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.error).toBe(mockError);
    expect(result.current.movies).toEqual([]);
  });

  it("isLoading vuelve a true al refetch", async () => {
    const { result } = renderHook(() => useMovies());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => {
      result.current.refetch();
    });
    expect(result.current.isLoading).toBe(true);
  });
});
