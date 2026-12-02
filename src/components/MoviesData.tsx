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
        const results = await MovieService.getMovies();
        setMovies(results.movies);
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
      <section className="section wrap" aria-labelledby="ultimos">
        <div className="section-head">
          <div>
            <h2 id="ultimos">Últimas 20 añadidas</h2>
            <p>Recién incorporadas al catálogo · actualizado hoy</p>
          </div>
        </div>

        <div className="chips" role="group" aria-label="Filtrar por género">
          <button className="chip is-active" type="button">
            Todas
          </button>
          <button className="chip" type="button">
            Acción
          </button>
          <button className="chip" type="button">
            Terror
          </button>
          <button className="chip" type="button">
            Thriller
          </button>
          <button className="chip" type="button">
            Drama
          </button>
          <button className="chip" type="button">
            Ciencia ficción
          </button>
          <button className="chip" type="button">
            Documental
          </button>
        </div>

        <div className="grid" style={{ marginTop: "1.5rem" }}>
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
        </div>
        <nav className="pagination" aria-label="Paginación">
          <a href="#" aria-current="page">
            1
          </a>
          <a href="#">2</a>
          <a href="#">3</a>
          <a href="#">4</a>
          <a href="#" aria-label="Página siguiente">
            →
          </a>
        </nav>
      </section>
    </>
  );
}
