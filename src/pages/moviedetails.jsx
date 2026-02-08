// useEffect and useState to load movie details from TMDB API when the component mounts
import { useEffect, useState } from "react";
// useParams to read movie ID from URL , Link for navigation
import { useParams, Link } from "react-router-dom";
// styles
import "../App.css";

// base URLs for TMDB API and images
const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";

// main component for movie details page
export default function MovieDetails() {
  // get movie id from url params , create state for movie details and loading status
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [status, setStatus] = useState("loading");

  // runs when component mounts or id changes
  useEffect(() => {
    async function load() {
      try {
        setStatus("loading");

        // fetch movie details from TMDB API
        const res = await fetch(`${TMDB_BASE}/movie/${id}?language=en-US`, {
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
            "Content-Type": "application/json;charset=utf-8",
          },
        });

        // convert response to JSON and store in state
        const data = await res.json();
        setMovie(data);
        setStatus("done");
      } catch (e) {
        console.error(e);
        setStatus("error");
      }
    }

    load();
  }, [id]);

  // show loading message while fetching data , error message if fetch fails , or movie details if fetch succeeds
  if (status === "loading")
    return (
      <div className="card">
        <p>Loading...</p>
      </div>
    );
  if (status === "error" || !movie)
    return (
      <div className="card">
        <p>Could not load movie.</p>
      </div>
    );

  return (
    <div className="card">
      {/* link to go back */}
      <Link className="back-link" to="/movies">
        ← Back to results
      </Link>

      <div className="movie-details-layout">
        {/* poster img */}
        {movie.poster_path ? (
          <img
            className="movie-details-poster"
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={`${movie.title} poster`}
          />
        ) : (
          <div className="movie-details-poster poster-fallback">No poster</div>
        )}

        {/* movie details */}
        <div className="movie-details-info">
          <h1>{movie.title}</h1>

          <p className="muted">
            {movie.release_date ? movie.release_date.slice(0, 4) : "Year N/A"}
            {" • "}
            {movie.runtime ? `${movie.runtime} min` : "Runtime N/A"}
          </p>

          {movie.genres?.length ? (
            <p className="muted">
              {movie.genres.map((g) => g.name).join(", ")}
            </p>
          ) : null}

          <p className="overview">
            {movie.overview || "No overview available."}
          </p>
        </div>
      </div>
    </div>
  );
}
