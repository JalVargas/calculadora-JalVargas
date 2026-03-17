/**
 * Layout — Wrapper principal con Navbar, main y Footer.
 * NFLOX-25: Navbar siempre visible, main con padding-top, Footer al final, min-height 100vh.
 */
import Navbar from "./Navbar/Navbar.jsx";
import Footer from "./Footer/Footer.jsx";
import "./Layout.css";

function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__main" role="main">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
