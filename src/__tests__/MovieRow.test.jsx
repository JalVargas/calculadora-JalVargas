/**
 * Tests de componente MovieRow.
 * NFLOX-54
 */
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import MovieRow from "../components/features/MovieRow/MovieRow.jsx";

const MOCK_MOVIES = [
  { id: 1, title: "Movie One", year: 2023, rating: 7.5, poster: "", backdrop: "", genre: "Action" },
  { id: 2, title: "Movie Two", year: 2022, rating: 8.0, poster: "", backdrop: "", genre: "Drama" },
  { id: 3, title: "Movie Three", year: 2021, rating: 6.9, poster: "", backdrop: "", genre: "Comedy" },
];

const renderRow = (props = {}) =>
  render(
    <MemoryRouter>
      <MovieRow title="Tendencias" movies={MOCK_MOVIES} {...props} />
    </MemoryRouter>
  );

describe("MovieRow", () => {
  it("renderiza el título", () => {
    renderRow();
    expect(screen.getByText("Tendencias")).toBeInTheDocument();
  });

  it("renderiza todas las cards de películas", () => {
    renderRow();
    expect(screen.getAllByRole("button").length).toBeGreaterThanOrEqual(3);
    expect(screen.getByText("Movie One")).toBeInTheDocument();
    expect(screen.getByText("Movie Two")).toBeInTheDocument();
    expect(screen.getByText("Movie Three")).toBeInTheDocument();
  });

  it("tiene botón de navegación izquierda", () => {
    renderRow();
    expect(
      screen.getByLabelText("Desplazar a la izquierda")
    ).toBeInTheDocument();
  });

  it("tiene botón de navegación derecha", () => {
    renderRow();
    expect(
      screen.getByLabelText("Desplazar a la derecha")
    ).toBeInTheDocument();
  });

  it("no renderiza nada con movies vacía", () => {
    const { container } = render(
      <MemoryRouter>
        <MovieRow title="Vacío" movies={[]} />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeNull();
  });

  it("botón prev dispara scroll", () => {
    // jsdom no implementa scrollBy, se mockea para evitar el error
    Element.prototype.scrollBy = () => {};
    renderRow();
    const prevBtn = screen.getByLabelText("Desplazar a la izquierda");
    expect(() => fireEvent.click(prevBtn)).not.toThrow();
  });

  it("tiene role=list en el contenedor de cards", () => {
    renderRow();
    expect(screen.getByRole("list")).toBeInTheDocument();
  });
});
