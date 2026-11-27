
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card-link">
      <div className="book-card">
        <h3>{book.title}</h3>

        <p>
          <strong>Author:</strong> {book.author}
        </p>

        <p>
          <strong>Genre:</strong> {book.genre?.name || "Unknown"}
        </p>

        <p>
          <strong>ISBN:</strong> {book.isbn}
        </p>

        <p>
          <strong>Total Copies:</strong> {book.totalCopies}
        </p>

        <span className="view-details">View Book Details →</span>
      </div>
    </Link>
  );
}

export default BookCard;
