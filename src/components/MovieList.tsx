import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";
import { Link } from "react-router-dom";
import GenresPagination from "./layout/GenresPagination";
import { BounceLoader } from "react-spinners";

const MovieList = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        const results = await MovieService.getMovies(page);
        setMovies(results.movies);
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      } finally {
        setloading(false);
      }
    }

    load();
  }, [page]);

  if (loading)
    return (
      <div className="spinner-center">
        <BounceLoader
          color="#36D7B7"
          loading={loading}
          size={100}
          speedMultiplier={0.1}
        />
      </div>
    );
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      <section className="section wrap" aria-labelledby="ultimos">
        <div className="section-head">
          <div>
            <h2 id="ultimos">Últimas añadidas</h2>
            <p>Recién incorporadas al catálogo</p>
          </div>
        </div>

        <div className="chips" role="group" aria-label="Filtrar por género">
          <GenresPagination />
        </div>

        <div className="grid" style={{ marginTop: "1.5rem" }}>
          {movies.map((movie) => (
            <article className="card" key={movie.id}>
              <Link to={`/movie/${movie.id}`} className="card-media">
                <img
                  src={movie.medium_cover_image}
                  alt={movie.title}
                  loading="lazy"
                  width="400"
                  height="600"
                />
                <span className="badge">{movie.rating}</span>
                <span className="card-overlay" aria-hidden="true">
                  <span>▶</span>
                </span>
              </Link>
              <div className="card-body">
                <h3 className="card-title">{movie.title}</h3>
                <p className="card-meta">{movie.year}</p>
              </div>
            </article>
          ))}
        </div>
        <nav className="pagination" aria-label="Paginación">
          <button
            onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
            disabled={page === 1}
            style={{
              background: "transparent",
              border: "none",
              cursor: page === 1 ? "not-allowed" : "pointer",
              opacity: page === 1 ? 0.5 : 1,
              color: "inherit",
              padding: "0.5rem 1rem",
            }}
          >
            ←
          </button>

          {[page, page + 1, page + 2, page + 3].map((p) => (
            <Link
              key={p}
              to="#"
              onClick={(e) => {
                e.preventDefault();
                setPage(p);
              }}
              aria-current={page === p ? "page" : undefined}
              className={page === p ? "is-active" : ""}
            >
              {p}
            </Link>
          ))}
          <button
            onClick={() => setPage((prev) => prev + 1)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: "inherit",
              padding: "0.5rem 1rem",
            }}
            aria-label="Página siguiente"
          >
            →
          </button>
        </nav>
      </section>
    </>
  );
};

export default MovieList;

