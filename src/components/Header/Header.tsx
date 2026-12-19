import { Link } from "react-router-dom";
import "./Header.css";



function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          Mini Vlog
        </Link>
        <nav className="header-nav">
          <Link to="/" className="header-link">
            Home
          </Link>
          <Link to="/signin" className="header-link">
            Sign In
          </Link>
          <Link to="/signup" className="header-link">
            Sign Up
          </Link>
        </nav>
      </div>

    </header>
  );
}

export default Header;
