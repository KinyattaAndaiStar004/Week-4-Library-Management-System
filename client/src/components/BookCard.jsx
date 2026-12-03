
import { Link } from "react-router-dom";
import { useReadingList } from "../hooks/useReadingList";

function BookCard({ book }) {
  const { readingList, addBook } = useReadingList();

  const isInReadingList = readingList.some(
    (item) => item.id === book.id
  );

  const handleAddToReadingList = () => {
    addBook(book);
  };

  return (
    <div className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link">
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
      </Link>

      <button
        type="button"
        onClick={handleAddToReadingList}
        disabled={isInReadingList}
      >
        {isInReadingList ? "Already in Reading List" : "Add to Reading List"}
      </button>
    </div>
  );
}

export default BookCard;
