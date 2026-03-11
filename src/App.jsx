import { useEffect, useState } from 'react';
import './App.css';
import { auth, db } from './Config/firebase';
import { getDocs, collection, query, where } from 'firebase/firestore';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import RoutesDefine from './Components/routes';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { ThemeProvider, useTheme } from './Components/ThemeContext';

function Navbar() {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accentOpen, setAccentOpen] = useState(false);
  const { theme, accent, toggleTheme, setAccent, ACCENT_COLORS } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentuser) => {
      setUser(currentuser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogOut = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      console.log(err);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-brand-icon">🔍</span>
        MangaLens
      </Link>

      <button
        className="navbar-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <ul className={`navbar-links ${mobileOpen ? 'open' : ''}`}>
        <li>
          <Link
            to="/"
            className={isActive('/') ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            🏠 Home
          </Link>
        </li>
        <li>
          <Link
            to="/translate"
            className={isActive('/translate') ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            🌐 Translate
          </Link>
        </li>
        {user ? (
          <li className="mobile-only-auth">
            <button onClick={handleLogOut} className="nav-logout-btn nav-auth-btn">
              Log Out
            </button>
          </li>
        ) : (
          <>
            <li className="mobile-only-auth">
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Log In
              </Link>
            </li>
            <li className="mobile-only-auth">
              <Link to="/signin" onClick={() => setMobileOpen(false)}>
                Sign Up
              </Link>
            </li>
          </>
        )}
      </ul>

      <div className="navbar-right">
        {/* Theme Toggle */}
        <button
          className="nav-icon-btn"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        {/* Accent Color Picker */}
        <div className="accent-picker-wrapper">
          <button
            className="nav-icon-btn"
            onClick={() => setAccentOpen(!accentOpen)}
            aria-label="Change accent color"
            title="Change accent color"
          >
            🎨
          </button>
          {accentOpen && (
            <div className="accent-picker-popover">
              {ACCENT_COLORS.map((c) => (
                <button
                  key={c.id}
                  className={`accent-swatch ${accent === c.id ? 'active' : ''}`}
                  style={{ backgroundColor: c.color }}
                  onClick={() => {
                    setAccent(c.id);
                    setAccentOpen(false);
                  }}
                  title={c.label}
                  aria-label={`Set accent to ${c.label}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Auth Button (Desktop) */}
        {user ? (
          <button onClick={handleLogOut} className="nav-auth-btn nav-logout-btn">
            Log Out
          </button>
        ) : (
          <Link to="/login" className="nav-auth-btn nav-login-btn" style={{ textDecoration: 'none' }}>
            Log In
          </Link>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <RoutesDefine />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;