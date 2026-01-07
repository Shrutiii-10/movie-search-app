import { useState, useEffect } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

function App() {
  const [search, setSearch] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch movies when app loads
  useEffect(() => {
    fetchMovies();
  }, []);

  // API call to fetch movies
  const fetchMovies = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=thewdb&s=${search}`
      );
      const data = await response.json();

      if (data.Response === "False") {
        setError("No movies found");
        setMovies([]);
      } else {
        setMovies(data.Search);
      }
    } catch (err) {
      setError("Failed to fetch movie data");
    }

    setLoading(false);
  };

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    fetchMovies();
  };

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>
      <p className="subtitle"></p>

      {/* Search Component */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
      />

      {/* Status messages */}
      {loading && <p className="info">Loading movies...</p>}
      {error && <p className="error">{error}</p>}

      {/* Movie List */}
      <MovieList movies={movies} />
    </div>
  );
}

export default App;
