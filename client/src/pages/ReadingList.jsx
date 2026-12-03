
import { Link } from "react-router-dom";
import { useReadingList } from "../hooks/useReadingList";

function ReadingList() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <div className="page-container">
      <h1>My Reading List</h1>

      {readingList.length === 0 ? (
        <p>Your reading list is empty. Add some books!</p>
      ) : (
        <>
          <p>You have {readingList.length} book(s) in your reading list.</p>

          <button type="button" onClick={clearList}>
            Clear Reading List
          </button>

          <div className="book-grid">
            {readingList.map((book) => (
              <div className="book-card" key={book.id}>
                <h3>{book.title}</h3>

                <p>
                  <strong>Author:</strong> {book.author}
                </p>

                <Link to={`/books/${book.id}`}>
                  View Book Details
                </Link>

                <br />

                <button
                  type="button"
                  onClick={() => removeBook(book.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ReadingList;
