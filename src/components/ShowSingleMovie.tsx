import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";
import { Link, useParams } from "react-router-dom";

const ShowSingleMovie = () => {
  const [movie, setMovie] = useState<Movie[]>([]);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams();
  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        const results = await MovieService.getMovieById(id);
        setMovie(results.movie);
        console.log(results.movie);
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
      <img src={movie.medium_cover_image} alt="" />
      <h1>{movie.title}</h1>
      <p>{movie.summary}</p>
      <span>{movie.year}</span>
    </>
  );
};

export default ShowSingleMovie;
