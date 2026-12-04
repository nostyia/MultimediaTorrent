import { useState, useEffect } from "react";
import { MovieService, type Movie } from "../services/apiService";
import { useParams } from "react-router-dom";
import NotFound from "./layout/NotFound";
import "./ShowSingleMovie.css";
import { BounceLoader } from "react-spinners";
import { createMagnetLink } from "../services/magnet";
import { TorrentPlayer } from "./TorrentPlayer";
const ShowSingleMovie = () => {
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setloading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { id } = useParams<{ id: string }>();
  const [magnet, setMagnet] = useState<string | null>(null);
  useEffect(() => {
    async function load() {
      try {
        setloading(true);
        if (!id) return;
        const results = await MovieService.getMovieById(Number(id));
        const movieData = results.movie;
        setMovie(movieData);

        if (movieData.torrents && movieData.torrents.length > 0) {
          const bestTorrent = movieData.torrents[0];
          const magnetUrl = createMagnetLink(bestTorrent.hash, movieData.title);
          setMagnet(magnetUrl);
        }
      } catch (err) {
        setError("No se pudieron cargar las películas.");
        console.log(err);
      } finally {
        setloading(false);
      }
    }

    load();
  }, [id]);

  if (!movie) return <p>Cargando película...</p>;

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
            {magnet ? (
              <TorrentPlayer magnetUri={magnet} />
            ) : (
              <p>No hay torrents disponibles.</p>
            )}
          </div>
        </div>
      )}
      {(!movie || !movie.title) && <NotFound />}
    </>
  );
};

export default ShowSingleMovie;
