import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../../services/apiService";
import { Link } from "react-router-dom";

const Hero = () => {
  const [movie, setMovie] = useState<Movie[]>([]);
  const [genres, setGenres] = useState([]);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const randomMovie = Math.floor(Math.random() * (75000 - 25000 + 1)) + 25000;

  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        const results = await MovieService.getMovieById(randomMovie);
        setMovie(results.movie);
        setGenres(results.movie.genres);
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      } finally {
        setloading(false);
      }
    }

    load();
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  return (
    /**
     * 
     *   id: number;
  title: string;
  rating: number;
  genres: [];
  summary: string;
  year: number;
  medium_cover_image?: string;
  torrents: [];
     */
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
          <p>{movie.summary}</p>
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
