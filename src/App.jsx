/**
 * App — Entry point del Netflix Clone con routing.
 * NFLOX-41: ErrorBoundary global.
 */
import { Component } from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Browse from "./pages/Browse/Browse.jsx";
import MovieDetailPage from "./pages/MovieDetailPage/MovieDetailPage.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import "./index.css";

/* ── ErrorBoundary global (NFLOX-41) ── */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            background: "#141414",
            color: "#fff",
            gap: "16px",
            padding: "0 4%",
            textAlign: "center",
          }}
          role="alert"
        >
          <h1 style={{ fontSize: "2rem", color: "#e50914" }}>
            Algo salió mal
          </h1>
          <p style={{ color: "#737373" }}>
            Ocurrió un error inesperado. Por favor recarga la página.
          </p>
          <button
            onClick={() => window.location.reload()}
            style={{
              background: "#e50914",
              color: "#fff",
              border: "none",
              padding: "12px 28px",
              borderRadius: "4px",
              fontSize: "1rem",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Recargar
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ── Router ── */
const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/browse" replace />,
  },
  {
    path: "/browse",
    element: (
      <Layout>
        <Browse />
      </Layout>
    ),
  },
  {
    path: "/browse/:id",
    element: (
      <Layout>
        <MovieDetailPage />
      </Layout>
    ),
  },
  {
    path: "*",
    element: (
      <Layout>
        <NotFound />
      </Layout>
    ),
  },
]);

function App() {
  return (
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  );
}

export default App;
