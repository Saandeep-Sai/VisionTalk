import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('style', 'position: absolute; left: -9999px;');
    liveRegion.textContent = menuOpen ? 'Menu closed' : 'Menu opened';
    document.body.appendChild(liveRegion);
    setTimeout(() => document.body.removeChild(liveRegion), 1000);
  };

  const handleKeyDownMenu = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleMenu();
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
      </ul>
    </nav>
  );
}

export default Navbar;