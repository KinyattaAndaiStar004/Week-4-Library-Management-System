
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BookDetail from "./pages/BookDetail";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="page-header">
        <p className="eyebrow">YOUR DIGITAL LIBRARY</p>
        <h1>Library Management System</h1>
        <p>Discover, explore and manage your favourite books.</p>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
