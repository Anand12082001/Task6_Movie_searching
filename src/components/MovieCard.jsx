import { Link } from "react-router-dom";

export default function MovieCard({ movie, onFavorite }) {
  return (
    <div className="border rounded p-2 shadow-md">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}
        alt={movie.Title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{movie.Title}</h2>
      <p>{movie.Year}</p>
      <div className="flex justify-between mt-2">
        <Link to={`/movie/${movie.imdbID}`} className="text-blue-600 underline">
          Details
        </Link>
        <button
          onClick={() => onFavorite(movie)}
          className="bg-white text-black px-2 rounded"
        >
         Add to favorites ❤️
        </button>
      </div>
    </div>
  );
}
