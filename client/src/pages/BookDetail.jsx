
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function BookDetail() {
  // Get the book ID from the URL
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch the selected book from the backend
  useEffect(() => {
    setLoading(true);
    setError("");
    setBook(null);

    api.get(`/books/${id}`)
      .then((response) => {
        setBook(response.data);
      })
      .catch((error) => {
        console.error(error);
        setError("Failed to load book details.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p>Loading book details...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (!book) {
    return <p>Book not found.</p>;
  }

  return (
    <div className="book-details">
      <h2>{book.title}</h2>

      <p><strong>Author:</strong> {book.author}</p>
      <p><strong>Genre:</strong> {book.genre?.name || "Unknown"}</p>
      <p><strong>ISBN:</strong> {book.isbn}</p>
      <p>
        <strong>Published Year:</strong>{" "}
        {book.publishedYear || "Not specified"}
      </p>
      <p><strong>Total Copies:</strong> {book.totalCopies}</p>

      <Link to="/">Back to Books</Link>
    </div>
  );
}

export default BookDetail;
