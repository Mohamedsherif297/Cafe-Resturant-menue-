import React, { useState, useEffect } from 'react';
import './Navbar.css';

interface NavbarProps {
  currentViewType: string;
  favoriteCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchFocus: () => void;
  onNavigate: (hash: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentViewType,
  favoriteCount,
  searchQuery,
  setSearchQuery,
  onSearchFocus,
  onNavigate,
}) => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavClick = (hash: string) => {
    onNavigate(hash);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="navbar glass-effect" role="navigation" aria-label="Main Navigation">
      <div className="navbar-container container">
        {/* Branding Logo */}
        <a href="#home" className="navbar-logo" onClick={() => handleNavClick('home')}>
          <span className="logo-accent">L'</span>Ambroisie
        </a>

        {/* Desktop Nav Links */}
        <div className="navbar-links">
          <a
            href="#home"
            className={`nav-link ${currentViewType === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </a>
          <a
            href="#category/all"
            className={`nav-link ${currentViewType === 'category' ? 'active' : ''}`}
            onClick={() => handleNavClick('category/all')}
          >
            Menu
          </a>
          <a
            href="#favorites"
            className={`nav-link ${currentViewType === 'favorites' ? 'active' : ''}`}
            onClick={() => handleNavClick('favorites')}
          >
            Favorites
            {favoriteCount > 0 && <span className="favorite-badge animate-scale-in">{favoriteCount}</span>}
          </a>
        </div>

        {/* Live Search & Controls */}
        <div className="navbar-controls">
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search dishes, ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={onSearchFocus}
              className="navbar-search"
              aria-label="Search the menu"
            />
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Theme switcher */}
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/* Hamburger Menu Toggle (Mobile) */}
          <button
            className={`hamburger-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Slide-out Mobile Menu */}
      <div className={`mobile-menu glass-effect ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          <a
            href="#home"
            className={`mobile-link ${currentViewType === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </a>
          <a
            href="#category/all"
            className={`mobile-link ${currentViewType === 'category' ? 'active' : ''}`}
            onClick={() => handleNavClick('category/all')}
          >
            Explore Menu
          </a>
          <a
            href="#favorites"
            className={`mobile-link ${currentViewType === 'favorites' ? 'active' : ''}`}
            onClick={() => handleNavClick('favorites')}
          >
            Favorites
            {favoriteCount > 0 && <span className="favorite-badge">{favoriteCount}</span>}
          </a>
        </div>
      </div>
    </nav>
  );
};
