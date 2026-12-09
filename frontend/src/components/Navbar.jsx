
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const nav = useNavigate();
  const location = useLocation();

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem('token')
  );

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('token'));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');

    setIsLoggedIn(false);
    nav('/');
  };

  return (
    <nav className="navbar">

      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>

        {!isLoggedIn && (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}

        {isLoggedIn && (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/favourites">Favourites</NavLink>

            <button onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>

      <Link to="/" className="navbar-brand">
        <h2 className="navbar-logo">TripMate</h2>
      </Link>

    </nav>
  );
};

export default Navbar;
