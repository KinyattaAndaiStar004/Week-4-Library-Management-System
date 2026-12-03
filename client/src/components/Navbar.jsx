
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useReadingList } from "../hooks/useReadingList";

function Navbar() {
  const { readingList } = useReadingList();
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  return (
    <nav className="auth-nav">
      <Link to="/">Home</Link>

      <Link to="/book-space">Book Space</Link>

      <Link to="/reading-list">
        My Reading List ({readingList.length})
      </Link>

      {isAuthenticated ? (
        <>
          <span>Welcome, {user?.name}</span>
          <button type="button" onClick={logout}>
            Logout
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;
