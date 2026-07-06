import React from 'react';
import { Button } from './Button';
import './Hero.css';

interface HeroProps {
  name: string;
  slogan: string;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ name, slogan, onExploreClick }) => {
  return (
    <section className="hero" aria-label="Hero Introduction">
      {/* Abstract Gradient Geometric Cover Background */}
      <div className="hero-cover-canvas">
        <div className="hero-blob blob-1"></div>
        <div className="hero-blob blob-2"></div>
        <div className="hero-blob blob-3"></div>
        <div className="hero-overlay"></div>
      </div>

      <div className="hero-content container">
        <div className="hero-text-block animate-slide-up">
          <span className="hero-tagline">CULINARY EXPERIENCE</span>
          <h1 className="hero-title">
            Welcome to <span className="text-gradient">{name}</span>
          </h1>
          <p className="hero-description">{slogan}</p>
          <div className="hero-actions">
            <Button variant="primary" size="lg" onClick={onExploreClick}>
              Explore Menu
              <span className="cta-arrow">→</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
