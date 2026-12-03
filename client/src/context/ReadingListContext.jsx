import { createContext, useEffect, useReducer } from "react";

// 1. Create the Reading List Context
export const ReadingListContext = createContext();

// 2. Create the reducer function
function readingListReducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK":
      // Prevent duplicate books
      if (state.some((book) => book.id === action.payload.id)) {
        return state;
      }

      return [...state, action.payload];

    case "REMOVE_BOOK":
      return state.filter((book) => book.id !== action.payload);

    case "CLEAR_LIST":
      return [];

    default:
      return state;
  }
}

// 3. Load saved books from localStorage
function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem("readingList");
    return savedList ? JSON.parse(savedList) : [];
  } catch (error) {
    console.error("Error loading reading list:", error);
    return [];
  }
}

// 4. Create the Provider component
export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    [],
    getInitialReadingList
  );

  // 5. Save the reading list whenever it changes
  useEffect(() => {
    localStorage.setItem("readingList", JSON.stringify(readingList));
  }, [readingList]);

  // 6. Add a book
  const addBook = (book) => {
    dispatch({
      type: "ADD_BOOK",
      payload: book,
    });
  };

  // 7. Remove a book
  const removeBook = (bookId) => {
    dispatch({
      type: "REMOVE_BOOK",
      payload: bookId,
    });
  };

  // 8. Clear the reading list
  const clearList = () => {
    dispatch({
      type: "CLEAR_LIST",
    });
  };

  return (
    <ReadingListContext.Provider
      value={{
        readingList,
        addBook,
        removeBook,
        clearList,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}