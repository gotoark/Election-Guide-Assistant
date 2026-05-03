import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useProgress } from '../../context/ProgressContext';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/timeline', label: 'Timeline', icon: '📊' },
  { to: '/vote-guide', label: 'Vote Guide', icon: '🧾' },
  { to: '/eligibility', label: 'Eligibility', icon: '✅' },
  { to: '/quiz', label: 'Quiz', icon: '🎮' },
  { to: '/map', label: 'Booths', icon: '📍' },
  { to: '/chat', label: 'Chat', icon: '💬' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, login, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { progressPercentage } = useProgress();
  const location = useLocation();

  return (
    <>
      <nav className="navbar" id="main-navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand" id="brand-link">
            <span className="navbar-logo">🗳️</span>
            <span className="navbar-title">Election Guide</span>
          </Link>

          <div className="navbar-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
                id={`nav-${link.label.toLowerCase().replace(' ', '-')}`}
              >
                <span className="navbar-link-icon">{link.icon}</span>
                <span className="navbar-link-label">{link.label}</span>
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              id="theme-toggle-btn"
              aria-label="Toggle theme"
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {/* Google Sign In hidden for now */}

            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              id="hamburger-btn"
              aria-label="Toggle menu"
            >
              <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
              <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
              <span className={`hamburger-line ${menuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile progress bar */}
        <div className="navbar-progress" style={{ '--progress': `${progressPercentage}%` }}>
          <div className="navbar-progress-fill" />
        </div>
      </nav>

      {/* Mobile slide-out menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`} id="mobile-menu">
        <div className="mobile-menu-overlay" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu-panel">
          <div className="mobile-menu-header">
            <span className="mobile-menu-title">🗳️ Election Guide</span>
            <button className="mobile-menu-close" onClick={() => setMenuOpen(false)}>✕</button>
          </div>

          {user && (
            <div className="mobile-user-info">
              <img
                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName || 'U'}&background=FF9933&color=fff`}
                alt={user.displayName}
                className="mobile-user-avatar"
              />
              <div>
                <div className="mobile-user-name">{user.displayName}</div>
                <div className="mobile-user-email">{user.email}</div>
              </div>
            </div>
          )}

          <div className="mobile-progress-section">
            <div className="mobile-progress-label">
              Progress: {progressPercentage}%
            </div>
            <div className="mobile-progress-bar">
              <div
                className="mobile-progress-fill"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          <div className="mobile-menu-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`mobile-link ${location.pathname === link.to ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="mobile-link-icon">{link.icon}</span>
                <span className="mobile-link-label">{link.label}</span>
              </Link>
            ))}
          </div>

          <div className="mobile-menu-footer">
            <button
              className="theme-toggle-mobile"
              onClick={toggleTheme}
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
            {/* Google Sign In hidden for now */}
          </div>
        </div>
      </div>
    </>
  );
}
