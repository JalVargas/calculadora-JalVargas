# Netflox — Netflix Clone

Clon de Netflix construido con React 19 + Vite. Proyecto educativo del tablero NFLOX en Jira.

## Stack

- **React 19** — UI
- **Vite 7** — Build tool y dev server
- **React Router DOM v7** — Routing
- **Vitest 4** + **@testing-library/react** — Testing
- **CSS vanilla** — Estilos (sin framework)

## Primeros pasos

```bash
npm install
npm run dev
```

La app estará disponible en `http://localhost:5173`. La ruta raíz (`/`) redirige automáticamente a `/browse`.

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo con HMR |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualizar el build de producción |
| `npm test` | Tests en modo watch |
| `npm test -- --run` | Tests en modo CI (una sola corrida) |
| `npm run test:coverage` | Tests con reporte de cobertura |
| `npm run lint` | Lint con ESLint |

## Estructura del proyecto

```
src/
├── data/
│   └── movies.js               # Mock data: 20 películas, 4 géneros
├── services/
│   ├── api.js                  # Utilidad base de fetch (simula latencia)
│   └── moviesService.js        # getAllMovies, getMovieById, getFeaturedMovies, getMoviesByGenre
├── hooks/
│   ├── useMovies.js            # Fetch + cache + loading/error/refetch
│   └── useKeyboard.js          # Hook de teclado (calculadora)
├── components/
│   ├── layout/
│   │   ├── Navbar/             # Navbar fija con efecto scroll, responsive, hamburger
│   │   ├── Footer/             # Footer con links y copyright
│   │   └── Layout.jsx          # Wrapper: Navbar + main + Footer
│   └── features/
│       ├── MovieCard/          # Tarjeta de película con hover + lazy loading
│       ├── MovieRow/           # Fila horizontal con scroll y botones prev/next
│       ├── HeroBanner/         # Banner principal con backdrop y botones de acción
│       └── MovieDetail/        # Vista detallada con backdrop, badges, descripción
├── pages/
│   ├── Browse/                 # Dashboard: HeroBanner + MovieRows por género
│   ├── MovieDetailPage/        # Página de detalle: useParams + getMovieById
│   └── NotFound/               # Página 404 estilo Netflix
├── __tests__/
│   ├── useMovies.test.js       # Tests del hook useMovies
│   ├── MovieCard.test.jsx      # Tests del componente MovieCard
│   ├── MovieRow.test.jsx       # Tests del componente MovieRow
│   └── Navbar.test.jsx         # Tests del componente Navbar
└── test/
    └── setup.js                # Configuración de jest-dom
```

## Rutas

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | — | Redirige a `/browse` |
| `/browse` | Browse | Catálogo con HeroBanner y rows |
| `/browse/:id` | MovieDetailPage | Detalle de película por id |
| `*` | NotFound | Página 404 |

## Componentes clave

### `useMovies` hook
```js
const { movies, featuredMovie, isLoading, error, refetch } = useMovies();
```
Retorna la lista completa de películas, la película destacada, estados de carga/error y una función `refetch`.

### `moviesService`
```js
getAllMovies()           // → Promise<Movie[]>
getMovieById(id)        // → Promise<Movie>
getFeaturedMovies()     // → Promise<Movie>
getMoviesByGenre(genre) // → Promise<Movie[]>
```

### `MovieCard`
```jsx
<MovieCard movie={movie} onClick={handleClick} />
```
Props: `movie` (objeto), `onClick` (opcional — si se omite navega a `/browse/:id`).

### `MovieRow`
```jsx
<MovieRow title="Acción" movies={actionMovies} />
```

### `HeroBanner`
```jsx
<HeroBanner movie={featuredMovie} />
```

## Tickets Jira implementados

| Ticket | Descripción | Estado |
|--------|-------------|--------|
| NFLOX-23 | Crear componente Navbar | ✅ |
| NFLOX-24 | Crear componente Footer | ✅ |
| NFLOX-25 | Crear componente Layout | ✅ |
| NFLOX-27 | Crear componente MovieCard | ✅ |
| NFLOX-28 | Crear componente MovieRow | ✅ |
| NFLOX-29 | Crear componente HeroBanner | ✅ |
| NFLOX-30 | Crear componente MovieDetail | ✅ |
| NFLOX-33 | Crear página Browse | ✅ |
| NFLOX-34 | Crear página MovieDetail | ✅ |
| NFLOX-35 | Crear página NotFound (404) | ✅ |
| NFLOX-37 | Crear servicio moviesService | ✅ |
| NFLOX-38 | Implementar hook useMovies | ✅ |
| NFLOX-39 | Conectar Browse con API | ✅ |
| NFLOX-40 | Conectar MovieDetail con API | ✅ |
| NFLOX-41 | Manejo de errores global | ✅ |
| NFLOX-42 | Implementar loading states | ✅ |
| NFLOX-44 | Responsive Navbar | ✅ |
| NFLOX-45 | Responsive MovieRow | ✅ |
| NFLOX-46 | Responsive HeroBanner | ✅ |
| NFLOX-47 | Responsive Forms | ✅ |
| NFLOX-48 | Implementar animaciones | ✅ |
| NFLOX-49 | Optimización de imágenes | ✅ |
| NFLOX-50 | Accesibilidad (a11y) | ✅ |
| NFLOX-52 | Configurar Vitest | ✅ |
| NFLOX-53 | Tests unitarios de hooks | ✅ |
| NFLOX-54 | Tests de componentes | ✅ |
| NFLOX-55 | Documentar componentes | ✅ |
| NFLOX-56 | Crear README completo | ✅ |
