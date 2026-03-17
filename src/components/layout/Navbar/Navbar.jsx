/**
 * Navbar — Barra de navegación fija con efecto de transparencia en scroll.
 * NFLOX-23, NFLOX-44: fixed, scroll effect, responsive.
 */
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogoClick = () => {
    navigate("/browse");
    setMenuOpen(false);
  };

  return (
    <nav
      className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="navbar__container">
        {/* Logo */}
        <button
          className="navbar__logo"
          onClick={handleLogoClick}
          aria-label="Ir a inicio"
        >
          NETFLOX
        </button>

        {/* Botón hamburguesa (mobile) */}
        <button
          className="navbar__hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Links de navegación */}
        <ul className={`navbar__links ${menuOpen ? "navbar__links--open" : ""}`}>
          <li>
            <Link
              to="/browse"
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/browse"
              className="navbar__link"
              onClick={() => setMenuOpen(false)}
            >
              Browse
            </Link>
          </li>
        </ul>

        {/* User menu */}
        <div className="navbar__user">
          <div
            className="navbar__avatar"
            aria-label="Perfil de usuario"
            role="img"
          >
            U
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
