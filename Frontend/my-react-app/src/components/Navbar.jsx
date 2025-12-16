import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            <div className="logo-icon">📚</div>
            <div className="logo-text">
              <span className="logo-main">Knowledge</span>
              <span className="logo-sub">HUB</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          <div className="nav-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              end
            >
              <span className="nav-icon">🏠</span>
              <span className="nav-text">Home</span>
            </NavLink>
            
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              <span className="nav-icon">ℹ️</span>
              <span className="nav-text">About</span>
            </NavLink>
            
            <NavLink 
              to="/contact" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              <span className="nav-icon">📞</span>
              <span className="nav-text">Contact</span>
            </NavLink>
            
            <div 
              className="dropdown"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="nav-link">
                <span className="nav-icon">📚</span>
                <span className="nav-text">Library</span>
                <span className="dropdown-arrow">▼</span>
              </button>
              {isDropdownOpen && (
                <div className="dropdown-menu">
                  <Link to="/books" className="dropdown-item">
                    <span className="dropdown-icon">📖</span>
                    Book Catalog
                  </Link>
                  <Link to="/borrow" className="dropdown-item">
                    <span className="dropdown-icon">📚</span>
                    Borrow Books
                  </Link>
                  <Link to="/events" className="dropdown-item">
                    <span className="dropdown-icon">📅</span>
                    Library Events
                  </Link>
                  <Link to="/membership" className="dropdown-item">
                    <span className="dropdown-icon">👥</span>
                    Membership
                  </Link>
                </div>
              )}
            </div>
            
            <NavLink 
              to="/signin" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              <span className="nav-icon">🔐</span>
              <span className="nav-text">Sign In</span>
            </NavLink>
            
            <NavLink 
              to="/signup" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link signup-highlight"}
            >
              <span className="nav-icon">✍️</span>
              <span className="nav-text">Sign Up</span>
            </NavLink>
          </div>
        </div>

        {/* User Actions & Search */}
        <div className="navbar-actions">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search books, authors..." 
              className="search-input"
            />
            <button className="search-btn">
              <span className="search-icon">🔍</span>
            </button>
          </div>
          
          {/* Profile/User Section - Show when logged in */}
          <div className="user-profile">
            <Link to="/profile" className="profile-link">
              <div className="profile-icon">👤</div>
              <span className="profile-text">Profile</span>
            </Link>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="menu-icon">{isMenuOpen ? "✕" : "☰"}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <div className="mobile-nav-links">
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
              onClick={() => setIsMenuOpen(false)}
              end
            >
              <span className="mobile-nav-icon">🏠</span>
              Home
            </NavLink>
            
            <NavLink 
              to="/about" 
              className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mobile-nav-icon">ℹ️</span>
              About
            </NavLink>
            
            <NavLink 
              to="/contact" 
              className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mobile-nav-icon">📞</span>
              Contact
            </NavLink>
            
            <NavLink 
              to="/books" 
              className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="mobile-nav-icon">📚</span>
              Books
            </NavLink>
            
            <div className="mobile-auth-section">
              <NavLink 
                to="/signin" 
                className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mobile-nav-icon">🔐</span>
                Sign In
              </NavLink>
              
              <NavLink 
                to="/signup" 
                className={({ isActive }) => isActive ? "mobile-nav-link active signup-mobile" : "mobile-nav-link signup-mobile"}
                onClick={() => setIsMenuOpen(false)}
              >
                <span className="mobile-nav-icon">✍️</span>
                Sign Up
              </NavLink>
            </div>
          </div>
          
          {/* Mobile Search */}
          <div className="mobile-search">
            <input 
              type="text" 
              placeholder="Search books..." 
              className="mobile-search-input"
            />
            <button className="mobile-search-btn">
              <span className="search-icon">🔍</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}