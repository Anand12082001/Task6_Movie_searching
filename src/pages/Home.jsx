import { useState, useEffect } from "react";
import { searchMovies } from "../api/omdb";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";

export default function Home({ favorites, setFavorites }) {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("Batman");
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      const data = await searchMovies(query, page, type);
      if (data.Response === "True") {
        setMovies(data.Search);
        setError("");
      } else { 
        setMovies([]);
        setError(data.Error);
      }
    }
    fetchData();
  }, [query, page, type]);

  const handleFavorite = (movie) => {
    if (!favorites.find((fav) => fav.imdbID === movie.imdbID)) {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="p-4">
      <SearchBar onSearch={(q) => { setQuery(q); setPage(1); }} />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border p-2 mb-4 rounded"
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-9">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} onFavorite={handleFavorite} />
        ))}
      </div>

      {movies.length > 0 && (
        <Pagination currentPage={page} onPageChange={setPage} />
      )}
    </div>
  );
}
