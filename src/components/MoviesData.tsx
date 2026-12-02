import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";

export function MoviesData() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        // Llamada limpia y directa a la función específica
        const results = await MovieService.getMovies();
        setMovies(results.data.movies);
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      } finally {
        setloading(false);
      }
    }

    load();
  }, []);

  if (loading) return <p>cargando películas...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      {movies.map((movie) => (
        <article className="card" key={movie.id}>
          <a href="#" className="card-media">
            <img
              src={movie.medium_cover_image}
              alt="Póster de Órbita Ciega"
              loading="lazy"
              width="400"
              height="600"
            />
            <span className="badge">4.7</span>
            <span className="card-overlay" aria-hidden="true">
              <span>▶</span>
              <span>+</span>
            </span>
          </a>
          <div className="card-body">
            <h3 className="card-title">{movie.title}</h3>
            <p className="card-meta">{movie.year}</p>
          </div>
        </article>
      ))}
    </>
  );
}
