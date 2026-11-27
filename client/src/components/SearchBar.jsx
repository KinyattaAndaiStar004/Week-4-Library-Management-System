
import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    // Wait 500 milliseconds before searching
    const timeout = setTimeout(() => {
      onSearch(inputValue.trim());
    }, 500);

    // Cancel the previous timer if the user keeps typing
    return () => clearTimeout(timeout);
  }, [inputValue, onSearch]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search by book title or author..."
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
