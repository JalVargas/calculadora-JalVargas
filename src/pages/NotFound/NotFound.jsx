/**
 * NotFound — Página 404 estilo Netflix.
 * NFLOX-35: diseño consistente, mensaje claro, link a home.
 */
import { Link } from "react-router-dom";
import "./NotFound.css";

function NotFound() {
  return (
    <div className="not-found" role="main">
      <div className="not-found__content">
        <p className="not-found__code" aria-label="Error 404">404</p>
        <h1 className="not-found__title">Página perdida</h1>
        <p className="not-found__message">
          Lo sentimos, no encontramos esta página. Encontrarás mucho por
          explorar en el inicio.
        </p>
        <Link to="/browse" className="not-found__home-btn" aria-label="Volver al inicio">
          Inicio de Netflox
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
