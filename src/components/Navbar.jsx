import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';
import { auth } from '../config/firebase';
import { signOut } from 'firebase/auth';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    setDropdownOpen(false);
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('style', 'position: absolute; left: -9999px;');
    liveRegion.textContent = menuOpen ? 'Menu closed' : 'Menu opened';
    document.body.appendChild(liveRegion);
    setTimeout(() => document.body.removeChild(liveRegion), 1000);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleKeyDownMenu = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
    }
  };

  const handleKeyDownDropdown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDropdown();
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setDropdownOpen(false);
      setMenuOpen(false);
      navigate('/');
    } catch (error) {
      console.error("Logout Error:", error.message);
      alert("Failed to log out. Please try again.");
    }
  };

  return (
    <nav className="navbar glass" role="navigation" aria-label="Main navigation">
      <h2 className="logo">Vision Talk</h2>
      <div
        className="hamburger"
        onClick={toggleMenu}
        onKeyDown={handleKeyDownMenu}
        tabIndex="0"
        role="button"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        ☰
      </div>
      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/" onClick={toggleMenu} tabIndex="0">Home</Link></li>
        <li><Link to="/chat" onClick={toggleMenu} tabIndex="0">Chat</Link></li>
        <li><Link to="/detect" onClick={toggleMenu} tabIndex="0">Detect</Link></li>
        <li><Link to="/settings" onClick={toggleMenu} tabIndex="0">Settings</Link></li>
        {user ? (
          <li className="profile-container">
            <div
              className="profile-circle"
              onClick={toggleDropdown}
              onKeyDown={handleKeyDownDropdown}
              tabIndex="0"
              role="button"
              aria-label="User profile menu"
              aria-expanded={dropdownOpen}
            >
              <img
                src={user.photoURL || '/default-profile.png'}
                alt="User profile"
                className="profile-pic"
              />
            </div>
            {dropdownOpen && (
              <div className="profile-dropdown glass">
                <div className="profile-info">
                  <img
                    src={user.photoURL || '/default-profile.png'}
                    alt="User profile"
                    className="profile-pic-dropdown"
                  />
                  <div>
                    <p className="profile-name">{user.displayName}</p>
                    <p className="profile-email">{user.email}</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="logout-button">
                  Logout
                </button>
              </div>
            )}
          </li>
        ) : (
          <li><Link to="/login" onClick={toggleMenu} className="login-link" tabIndex="0">Login</Link></li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;