import { useState, useEffect } from "react";
import api from "../services/api";
import SearchBar from "../components/SearchBar";
import BookGrid from "../components/BookGrid";
import { Link } from "react-router-dom";

function HomePage() {
  const [search, setSearch] = useState("");
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  // Fetch available genres when the homepage loads
  useEffect(() => {
    api
      .get("/genres")
      .then((response) => {
        setGenres(response.data);
      })
      .catch((error) => {
        console.error("Failed to load genres:", error);
      });
  }, []);

  return (
    <div>
      <nav className="reading-list-nav">
        <Link to="/reading-list">My Reading List</Link>
      </nav>
      
      <h2>Available Books</h2>

      {/* Search component */}
      <SearchBar onSearch={setSearch} />

      {/* Genre filter */}
      <div className="genre-filter">
        <label htmlFor="genre">Filter by genre:</label>

        <select
          id="genre"
          value={selectedGenre}
          onChange={(event) => setSelectedGenre(event.target.value)}
        >
          <option value="">All Genres</option>

          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>
      </div>

      {/* Sorting options */}
      <div className="sort-container">
        <label htmlFor="sort">Sort books by:</label>

        <select
          id="sort"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Default Order</option>
          <option value="title-asc">Title (A–Z)</option>
          <option value="title-desc">Title (Z–A)</option>
          <option value="author-asc">Author (A–Z)</option>
          <option value="author-desc">Author (Z–A)</option>
        </select>
      </div>

      {/* Display filtered and sorted books */}
      <BookGrid search={search} genreId={selectedGenre} sortOrder={sortOrder} />
    </div>
  );
}

export default HomePage;
