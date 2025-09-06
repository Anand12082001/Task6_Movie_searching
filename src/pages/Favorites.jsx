import MovieCard from "../components/MovieCard";

export default function Favorites({ favorites }) {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Favorites ❤️</h1>
      {favorites.length === 0 ? (
        <p>No favorites added yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onFavorite={() => {}} />
          ))}
        </div>
      )}
    </div>
  );
}
