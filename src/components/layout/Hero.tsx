import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../../services/apiService";
import { Link } from "react-router-dom";

const Hero = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [genres, setGenres] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const randomMovie = Math.floor(Math.random() * (75000 - 25000 + 1)) + 25000;

    async function load() {
      try {
        const results = await MovieService.getMovieById(randomMovie);
        setMovie(results.movie);
        setGenres(results.movie.genres || []);
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      }
    }

    load();
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!movie) return null;

  return (
    <>
      <section className="hero">
        <img src={movie.large_cover_image} alt="" width="1600" height="900" />
        <div className="wrap hero-inner">
          <h1>{movie.title}</h1>
          <div className="hero-meta">
            <span className="pill pill-score">★ {movie.rating}</span>
            <span>{movie.year}</span>
            <span>·</span>
            {genres.map((g) => (
              <span key={g}>{g}</span>
            ))}
            <span>·</span>
          </div>
          <p>{movie.description_full}</p>
          <div className="hero-actions">
            <Link to={`/movie/${movie.id}`} className="btn btn-primary">
              ▶ Reproducir
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;

