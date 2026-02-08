// useState : allows store / update state in a functional component
import { useState } from "react";
// Link : component for linking to other routes in the app
import { Link } from "react-router-dom";
// styles
import "../App.css";

// base url for TMDB API
const TMDB_BASE = "https://api.themoviedb.org/3";

// main component for movies page
export default function Movies() {
  // state for search query, movies results, loading status, and error message
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  // status can be "idle" (no search yet), "loading" (search in progress), "done" (search completed successfully), or "error" (search failed)
  const [status, setStatus] = useState("idle");
  // stores error message to display to user if search fails
  const [errorMessage, setErrorMessage] = useState("");

  // runs when user submits search form
  async function handleSearch(e) {
    // prevent refresh
    e.preventDefault();
    // remove extra spaces
    const trimmed = query.trim();
    // if query empty , return
    if (!trimmed) return;

    try {
      // show loading state
      setStatus("loading");
      setErrorMessage("");

      // read TMDB token from .env
      const token = import.meta.env.VITE_TMDB_TOKEN;

      // if no token , show error
      if (!token) {
        setStatus("error");
        setErrorMessage(
          "TMDB token missing. Check your .env file (VITE_TMDB_TOKEN=...) and restart npm run dev.",
        );
        return;
      }

      // construct search URL with query and parameters
      const url = `${TMDB_BASE}/search/movie?query=${encodeURIComponent(
        trimmed,
      )}&include_adult=false&language=en-US&page=1`;

      // make API request to TMDB
      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json;charset=utf-8",
        },
      });

      // convert response to JSON
      const data = await res.json();

      // if failed response , handle error
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.status_message || "Request failed.");
        setMovies([]);
        return;
      }

      // make sure data.results is an array before setting movies state
      const results = Array.isArray(data.results) ? data.results : [];
      // save results to state and show done status
      setMovies(results);
      setStatus("done");
    } catch (err) {
      // catch network errors or other unexpected errors
      console.error(err);
      setStatus("error");
      setErrorMessage("Something went wrong. Check the console for details.");
      setMovies([]);
    }
  }

  return (
    <div className="card card-animate-in">
      <h1>Movie Search</h1>

      {/* search form */}
      <form className="form" onSubmit={handleSearch}>
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a movie..."
        />
        <button type="submit">Search</button>
      </form>

      {status === "loading" && <p>Loading...</p>}
      {status === "error" && <p>{errorMessage}</p>}
      {status === "done" && movies.length === 0 && <p>No results found.</p>}

      {/* movie results list */}
      <ul className="list">
        {movies.map((m) => {
          const year = m.release_date ? m.release_date.slice(0, 4) : "";
          const rating =
            typeof m.vote_average === "number"
              ? m.vote_average.toFixed(1)
              : null;

          return (
            <li key={m.id} className="list-item">
              <Link className="movie-link" to={`/movies/${m.id}`}>
                <span className="movie-link-title">
                  {m.title} {year ? `(${year})` : ""}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
