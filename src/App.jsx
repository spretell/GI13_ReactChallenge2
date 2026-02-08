// importing necessary components and hooks from react-router-dom
import { Routes, Route, Link, Navigate } from "react-router-dom";
// allows access to current URL path
import { useLocation } from "react-router-dom";
// import page components
import Home from "./pages/home";
import Counter from "./pages/counter";
import Movies from "./pages/movies";
import MovieDetails from "./pages/moviedetails";
import Todo from "./pages/todo";
import TodoDetails from "./pages/tododetails";
// styles
import "./App.css";

// main app component
export default function App() {
  // get current URL path
  const location = useLocation();

  // determine current route to apply appropriate page class for styling and animations
  const isMoviesRoute = location.pathname.startsWith("/movies");
  const isTodosRoute = location.pathname.startsWith("/todos");
  const isHomeRoute = location.pathname === "/";

  const pageClass = isHomeRoute
    ? "page page--home"
    : isMoviesRoute
      ? "page page--movies"
      : isTodosRoute
        ? "page page--todos"
        : "page page--default";

  return (
    <>
      {/* nav bar */}
      <nav className="nav">
        <Link to="/counter">Counter</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/todos">To-do</Link>

        <div className="nav-right">
          <Link to="/">Home</Link>
        </div>
      </nav>

      {/* main page content */}
      <main key={location.pathname} className={pageClass}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />
          <Route path="/todos" element={<Todo />} />
          <Route path="/todos/:id" element={<TodoDetails />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-col">
            <h3 className="footer-title">Resources</h3>
            <a
              className="footer-link"
              href="https://redventures.udemy.com/course/react-the-complete-guide-incl-redux/learn/lecture/39649006#overview"
              target="_blank"
              rel="noreferrer"
            >
              Udemy: React - The Complete Guide
            </a>
            <a
              className="footer-link"
              href="https://react-tutorial.app"
              target="_blank"
              rel="noreferrer"
            >
              React Tutorial App
            </a>
            <a
              className="footer-link"
              href="https://developer.themoviedb.org/docs/getting-started"
              target="_blank"
              rel="noreferrer"
            >
              TMDB API
            </a>
          </div>

          <div className="footer-col footer-col-right">
            <h3 className="footer-title">Connect</h3>
            <a
              className="footer-link"
              href="https://github.com/spretell"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="footer-link"
              href="https://www.linkedin.com/in/stephaniepretell/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
