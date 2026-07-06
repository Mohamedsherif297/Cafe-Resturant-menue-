import React from 'react';
import { Hero } from '../components/Hero';
import { SectionTitle } from '../components/SectionTitle';
import { CategoryCard } from '../components/CategoryCard';
import './HomeView.css';

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface HomeViewProps {
  restaurant: {
    name: string;
    slogan: string;
    description: string;
  };
  categories: Category[];
  onNavigate: (hash: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  restaurant,
  categories,
  onNavigate,
}) => {
  return (
    <div className="home-view animate-fade">
      {/* Hero Section */}
      <Hero
        name={restaurant.name}
        slogan={restaurant.slogan}
        onExploreClick={() => onNavigate('category/all')}
      />

      {/* Categories Showcase */}
      <section className="categories-section container" aria-labelledby="categories-heading">
        <SectionTitle
          title="Curated Menu Categories"
          subtitle="Gastronomy Selections"
          alignment="center"
        />
        
        <div className="categories-grid" id="categories-heading">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              id={category.id}
              name={category.name}
              description={category.description}
              icon={category.icon}
              onClick={() => onNavigate(`category/${category.id}`)}
            />
          ))}
        </div>
      </section>

      {/* Culinary Philosophy Section (Apple/Stripe aesthetic styling) */}
      <section className="philosophy-section glass-effect container">
        <div className="philosophy-content">
          <span className="philosophy-tag">OUR GASTRONOMIC VISION</span>
          <h2 className="philosophy-title">Purity of Ingredients. Precision of Craft.</h2>
          <p className="philosophy-text">{restaurant.description}</p>
          <div className="philosophy-features">
            <div className="ph-feature">
              <span className="ph-feature-icon">🌿</span>
              <h4 className="ph-feature-title">Organic Sourcing</h4>
              <p className="ph-feature-desc">All products are sourced directly from sustainable local farms.</p>
            </div>
            <div className="ph-feature">
              <span className="ph-feature-icon">✨</span>
              <h4 className="ph-feature-title">Artisanal Touch</h4>
              <p className="ph-feature-desc">Every element is handmade in our laboratory by expert craftsmen.</p>
            </div>
            <div className="ph-feature">
              <span className="ph-feature-icon">🍷</span>
              <h4 className="ph-feature-title">Exquisite Pairings</h4>
              <p className="ph-feature-desc">Carefully matched beverage pairings curated by our sommelier.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
