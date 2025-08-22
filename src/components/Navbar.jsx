import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        
        <div className="navbar-logo">
          <Link to="/">Aura</Link>
        </div>

      
        <div className="navbar-links">
          <Link to="/" className="navbar-link">Home</Link>
          <Link to="/doctor" className="navbar-link">Doctors</Link>
          <Link to="/about" className="navbar-link">About</Link>
          <Link to="/login" className="navbar-link">Appointment</Link>           
        </div>

        <div className="navbar-button">
          <Link to="/login" className="get-started-btn">Login</Link>
        </div>
       
        <div className="navbar-hamburger" onClick={toggleMenu}>
          <span className="hamburger-icon">☰</span>
        </div>
      </div>

     
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/" className="navbar-link" onClick={closeMenu}>Home</Link>
          <Link to="/doctors" className="navbar-link" onClick={closeMenu}>Doctors</Link>
          <Link to="/about" className="navbar-link" onClick={closeMenu}>About</Link>
          <Link to="/appointment" className="navbar-link" onClick={closeMenu}>Appointment</Link>
          <Link to="/login" className="get-started-btn" onClick={closeMenu}>Login</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;