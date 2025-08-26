import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getCurrentUser, logout } from '../utils/auth';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navigation.css';

const Navigation = () => {
  const location = useLocation();
  const currentUser = getCurrentUser();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo" onClick={closeMenu}>🐾 PetAdopt</Link>

        <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation menu">
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className={`nav-links ${isMenuOpen ? 'nav-links-open' : ''}`}>
          <li><Link to="/pets" className={location.pathname === '/pets' ? 'active' : ''} onClick={closeMenu}>Browse Pets</Link></li>
          <li><Link to="/articles" className={location.pathname === '/articles' ? 'active' : ''} onClick={closeMenu}>Articles</Link></li>
          <li><Link to="/events" className={location.pathname === '/events' ? 'active' : ''} onClick={closeMenu}>Events</Link></li>
          <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={closeMenu}>Contact</Link></li>
          
          {currentUser ? (
            <>
              {currentUser.role === 'admin' ? (
                <li><Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''} onClick={closeMenu}>Admin Dashboard</Link></li>
              ) : (
                <li><Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''} onClick={closeMenu}>My Dashboard</Link></li>
              )}
              <li className="user-menu">
                <span className="user-name">Welcome, {currentUser.name}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </li>
            </>
          ) : (
            <li><Link to="/login" className={location.pathname === '/login' ? 'active' : ''} onClick={closeMenu}>Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;
