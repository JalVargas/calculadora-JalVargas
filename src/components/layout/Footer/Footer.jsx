/**
 * Footer — Pie de página con links y copyright.
 * NFLOX-24
 */
import "./Footer.css";

const FOOTER_LINKS = [
  "Preguntas frecuentes",
  "Relaciones con inversores",
  "Privacidad",
  "Velocidad de Internet",
  "Centro de ayuda",
  "Empleos",
  "Preferencias de cookies",
  "Avisos legales",
  "Información corporativa",
  "Contáctanos",
  "Términos de uso",
];

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container">
        <p className="footer__tagline">
          ¿Preguntas? Llama al{" "}
          <a href="tel:+1-844-505-2993" className="footer__phone">
            1-844-505-2993
          </a>
        </p>
        <ul className="footer__links" aria-label="Links del pie de página">
          {FOOTER_LINKS.map((link) => (
            <li key={link}>
              <a href="#" className="footer__link">
                {link}
              </a>
            </li>
          ))}
        </ul>
        <p className="footer__copyright">
          &copy; {year} Netflox, Inc.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
