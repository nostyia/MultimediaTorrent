import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";
import { useParams } from "react-router-dom";
import NotFound from "./layout/NotFound";
import "./ShowSingleMovie.css";
import { BounceLoader } from "react-spinners";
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
  console.log(movie);
  return (
    <>
      {movie && movie.title && (
        <div className="single-movie">
          <div className="poster">
            <img src={movie.medium_cover_image} alt="" />
          </div>
          <div className="movie-info">
            <h1>{movie.title}</h1>
            <span>{movie.year}</span>
            <div className="chips movie-genres">
              {movie.genres.map((g) => (
                <span className="chip" key={g}>
                  {g}
                </span>
              ))}
            </div>
            <p>{movie.description_full}</p>
          </div>
        </div>
      )}
      {(!movie || !movie.title) && <NotFound />}
    </>
  );
};

export default ShowSingleMovie;

