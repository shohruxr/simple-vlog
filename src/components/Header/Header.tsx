import { Link } from "react-router-dom";
import "./Header.css";

function Header({ user }) {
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
          {user ? (
            <>
              <Link to="/articles/new" className="header-link">
                ✎ New Article
              </Link>
              <Link to="/settings" className="header-link">
                ⚙ Settings
              </Link>
              <Link to="/profile" className="header-link profile">
                {user.username}
                {user.image && (
                  <img
                    src={user.image}
                    alt={user.username}
                    width={20}
                    height={20}
                    style={{ borderRadius: "50%" }}
                  />
                )}
              </Link>
              {/* <button onClick={handleLogout}>Logout</button> */}
            </>
          ) : (
            <>
              <Link to="/sign-in" className="header-link">
                Sign In
              </Link>
              <Link to="/sign-up" className="header-link">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
