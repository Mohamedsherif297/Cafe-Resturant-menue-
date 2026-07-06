import React from 'react';
import './Footer.css';

interface FooterProps {
  restaurant: {
    name: string;
    slogan: string;
    hours: string;
    location: string;
    contact: string;
  };
  onNavigate: (hash: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ restaurant, onNavigate }) => {
  return (
    <footer className="footer" role="contentinfo" aria-label="Footer Area">
      <div className="footer-container container">
        <div className="footer-branding">
          <a href="#home" className="footer-logo" onClick={() => onNavigate('home')}>
            <span className="logo-accent">L'</span>Ambroisie
          </a>
          <p className="footer-slogan">{restaurant.slogan}</p>
        </div>

        <div className="footer-info">
          <div className="info-block">
            <h4 className="info-title">Hours</h4>
            <p className="info-text">{restaurant.hours}</p>
          </div>
          
          <div className="info-block">
            <h4 className="info-title">Location</h4>
            <p className="info-text">{restaurant.location}</p>
          </div>

          <div className="info-block">
            <h4 className="info-title">Contact</h4>
            <p className="info-text">{restaurant.contact}</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom container">
        <p className="copyright">© {new Date().getFullYear()} {restaurant.name}. Designed with contemporary elegance.</p>
        <div className="footer-secondary-links">
          <a href="#category/all" onClick={() => onNavigate('category/all')}>Menu</a>
          <a href="#favorites" onClick={() => onNavigate('favorites')}>Favorites</a>
        </div>
      </div>
    </footer>
  );
};
