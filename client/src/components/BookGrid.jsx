
import { useState, useEffect } from "react";
import api from "../services/api";
import BookCard from "./BookCard";

function BookGrid({ search, genreId, sortOrder }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch books whenever search or genre changes
  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError("");

    const params = { limit: 100 };

    if (search.trim()) {
      params.search = search.trim();
    }

    if (genreId) {
      params.genreId = genreId;
    }

    api.get("/books", { params })
      .then((response) => {
        if (!cancelled) {
          setBooks(response.data.data);
        }
      })
      .catch((error) => {
        console.error(error);

        if (!cancelled) {
          setError("Failed to load books. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [search, genreId]);

  // Sort books based on the selected option
  const sortedBooks = [...books].sort((a, b) => {
    switch (sortOrder) {
      case "title-asc":
        return a.title.localeCompare(b.title);

      case "title-desc":
        return b.title.localeCompare(a.title);

      case "author-asc":
        return a.author.localeCompare(b.author);

      case "author-desc":
        return b.author.localeCompare(a.author);

      default:
        return a.id - b.id;
    }
  });

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (sortedBooks.length === 0) {
    return <p>No books found. Try another search or genre.</p>;
  }

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
