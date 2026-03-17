/**
 * Tests de componente MovieCard.
 * NFLOX-54
 */
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import MovieCard from "../components/features/MovieCard/MovieCard.jsx";

const MOCK_MOVIE = {
  id: 1,
  title: "Test Movie",
  year: 2024,
  rating: 8.5,
  poster: "https://example.com/poster.jpg",
  backdrop: "https://example.com/backdrop.jpg",
  genre: "Action",
  description: "A test movie",
};

const renderCard = (props = {}) =>
  render(
    <MemoryRouter>
      <MovieCard movie={MOCK_MOVIE} {...props} />
    </MemoryRouter>
  );

describe("MovieCard", () => {
  it("renderiza sin errores", () => {
    renderCard();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("muestra la imagen con alt correcto", () => {
    renderCard();
    const img = screen.getByAltText("Test Movie");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("loading", "lazy");
  });

  it("muestra el título en el overlay", () => {
    renderCard();
    expect(screen.getByText("Test Movie")).toBeInTheDocument();
  });

  it("muestra el año y rating", () => {
    renderCard();
    expect(screen.getByText("2024")).toBeInTheDocument();
    expect(screen.getByText(/8\.5/)).toBeInTheDocument();
  });

  it("llama onClick cuando se hace click", () => {
    const handleClick = vi.fn();
    renderCard({ onClick: handleClick });
    fireEvent.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledWith(MOCK_MOVIE);
  });

  it("llama onClick al presionar Enter", () => {
    const handleClick = vi.fn();
    renderCard({ onClick: handleClick });
    fireEvent.keyDown(screen.getByRole("button"), { key: "Enter" });
    expect(handleClick).toHaveBeenCalledWith(MOCK_MOVIE);
  });

  it("tiene aria-label descriptivo", () => {
    renderCard();
    expect(
      screen.getByLabelText("Ver detalles de Test Movie")
    ).toBeInTheDocument();
  });
});
