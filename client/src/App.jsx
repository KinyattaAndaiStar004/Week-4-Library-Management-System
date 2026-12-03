
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import BookDetail from "./pages/BookDetail";
import ReadingList from "./pages/ReadingList";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SpaceBookingPage from "./pages/SpaceBookingPage";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import { ReadingListProvider } from "./context/ReadingListContext";

import "./App.css";

function AppContent() {
  return (
    <div className="app">
      <header className="page-header">
        <p className="eyebrow">YOUR DIGITAL LIBRARY</p>
        <h1>Library Management System</h1>
        <p>Discover, explore and manage your favourite books.</p>

        <Navbar />
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/reading-list"
            element={
              <ProtectedRoute>
                <ReadingList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/book-space"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <ReadingListProvider>
      <AppContent />
    </ReadingListProvider>
  );
}

export default App;
