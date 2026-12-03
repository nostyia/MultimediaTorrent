import { Link } from "react-router-dom";

const GenresPagination = () => {
  const genreList = [
    "Action",
    "Adventure",
    "Animation",
    "Biography",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "History",
    "Horror",
    "Musical",
    "Music",
    "Mystery",
    "News",
    "Reality-TV",
    "Romance",
    "Sci-Fi",
    "Sport",
    "Talk-Show",
    "Thriller",
    "War",
    "Western",
  ];
  return (
    <>
      {genreList.map((g) => (
        <Link to={`/genre/${g.toLowerCase()}`} key={g} className="chip">
          {g}
        </Link>
      ))}
    </>
  );
};

export default GenresPagination;
