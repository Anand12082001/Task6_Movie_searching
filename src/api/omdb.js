const API_URL = "https://www.omdbapi.com/";
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// 🔍 Search Movies
export async function searchMovies(query, page = 1, type = "") {
  try {
    const url = `${API_URL}?apikey=${API_KEY}&s=${query}&page=${page}${
      type ? `&type=${type}` : ""
    }`;
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching movies:", err);
    return { Response: "False", Error: "Failed to fetch movies" };
  }
}

// 🎬 Get Movie by ID
export async function getMovieById(id) {
  try {
    const url = `${API_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("Error fetching movie:", err);
    return { Response: "False", Error: "Failed to fetch movie" };
  }
}
