import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";
import { useParams } from "react-router-dom";
import NotFound from "./layout/NotFound";

const ShowSingleMovie = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        if (!id) return;
        const results = await MovieService.getMovieById(Number(id));
        setMovie(results.movie);
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      } finally {
        setloading(false);
      }
    }

    load();
  }, [id]);

  if (loading) return <p>cargando películas...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <>
      {movie && movie.title && (
        <>
          <img src={movie.medium_cover_image} alt="" />
          <h1>{movie.title}</h1>
          <p>{movie.summary}</p>
          <span>{movie.year}</span>
        </>
      )}
      {(!movie || !movie.title) && <NotFound />}
    </>
  );
};

export default ShowSingleMovie;

