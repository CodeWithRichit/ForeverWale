import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/find-matches', label: 'Find Matches' },
  { to: '/post-your-details', label: 'Post Your Details' },
  { to: '/about-us', label: 'About Us' },
  { to: '/contact-us', label: 'Contact Us' }
];

export default function Navbar() {
  const { user, logOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);          // hamburger menu on small screens

  // Logout button: log out, then go to the Home page
  function handleLogout(event) {
    event.preventDefault();
    logOut();
    navigate('/');
  }

  // Close the menu after a link is tapped
  function closeMenuOnLink(event) {
    if (event.target.closest('a')) setMenuOpen(false);
  }

  const open = menuOpen ? ' is-open' : '';

  return (
    <header className="site-header">
      <nav className="navbar wrap">
        <Link to="/" className="logo">Forever<span>Wale</span></Link>

        <button type="button" className={'nav-toggle' + open} aria-label="Toggle menu"
          aria-expanded={menuOpen} onClick={function () { setMenuOpen(!menuOpen); }}>
          <span></span>
        </button>

        <ul className={'nav-links' + open} onClick={closeMenuOnLink}>
          {LINKS.map(function (link) {
            return (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'}>{link.label}</NavLink>
              </li>
            );
          })}
          {user
            ? <li><a href="#" onClick={handleLogout}>Logout</a></li>
            : <li><NavLink to="/signin">Sign In</NavLink></li>}
        </ul>

        <div className="nav-right">
          <button type="button" className="theme-toggle" aria-label="Toggle dark mode"
            title="Toggle light / dark theme" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          {!user && <Link to="/signup" className="btn btn-solid">Sign Up</Link>}
        </div>
      </nav>
    </header>
  );
}
