/**
 * Tests de componente Navbar.
 * NFLOX-54
 */
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Navbar from "../components/layout/Navbar/Navbar.jsx";

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  );

describe("Navbar", () => {
  it("renderiza el logo NETFLOX", () => {
    renderNavbar();
    expect(screen.getByText("NETFLOX")).toBeInTheDocument();
  });

  it("tiene link de Home", () => {
    renderNavbar();
    const links = screen.getAllByText("Home");
    expect(links.length).toBeGreaterThan(0);
  });

  it("tiene link de Browse", () => {
    renderNavbar();
    const links = screen.getAllByText("Browse");
    expect(links.length).toBeGreaterThan(0);
  });

  it("tiene avatar de usuario", () => {
    renderNavbar();
    expect(screen.getByRole("img", { name: /Perfil/i })).toBeInTheDocument();
  });

  it("tiene navigation role", () => {
    renderNavbar();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });

  it("aplica clase scrolled al hacer scroll", () => {
    renderNavbar();
    const nav = screen.getByRole("navigation");
    expect(nav).not.toHaveClass("navbar--scrolled");

    act(() => {
      Object.defineProperty(window, "scrollY", { value: 100, writable: true });
      fireEvent.scroll(window);
    });

    expect(nav).toHaveClass("navbar--scrolled");
  });

  it("el hamburger button tiene aria-label", () => {
    renderNavbar();
    expect(
      screen.getByLabelText("Abrir menú")
    ).toBeInTheDocument();
  });
});
