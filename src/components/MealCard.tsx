import React from 'react';
import { ImageCarousel } from './ImageCarousel';
import { Badge } from './Badge';
import './MealCard.css';

interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  prepTime: number;
  images: string[];
  isPopular?: boolean;
  isChefRecommended?: boolean;
}

interface MealCardProps {
  meal: Meal;
  isFav: boolean;
  onToggleFavorite: (id: string, name: string) => void;
  onClick: (id: string) => void;
}

export const MealCard: React.FC<MealCardProps> = ({
  meal,
  isFav,
  onToggleFavorite,
  onClick,
}) => {
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(meal.id, meal.name);
  };

  return (
    <div
      className="meal-card animate-scale-in"
      onClick={() => onClick(meal.id)}
      role="button"
      tabIndex={0}
      aria-label={`View details of ${meal.name}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick(meal.id);
        }
      }}
    >
      {/* Top Slider Section */}
      <div className="meal-card-image-wrapper">
        <ImageCarousel dishId={meal.id} images={meal.images} />
        
        {/* Favorite Icon */}
        <button
          className={`meal-favorite-btn ${isFav ? 'favorited' : ''}`}
          onClick={handleFavoriteClick}
          aria-label={isFav ? `Remove ${meal.name} from favorites` : `Add ${meal.name} to favorites`}
        >
          {isFav ? '❤️' : '🤍'}
        </button>

        {/* Badges Overlay */}
        <div className="meal-badges-overlay">
          {meal.isChefRecommended && <Badge type="chef">Chef Recommendation</Badge>}
          {meal.isPopular && !meal.isChefRecommended && <Badge type="popular">Best Seller</Badge>}
        </div>
      </div>

      {/* Info Content Section */}
      <div className="meal-card-info">
        <div className="meal-card-header">
          <h3 className="meal-card-title">{meal.name}</h3>
          <span className="meal-card-price">${meal.price.toFixed(2)}</span>
        </div>
        
        <p className="meal-card-description">{meal.description}</p>
        
        <div className="meal-card-meta">
          <span className="meta-item">
            <span className="meta-icon">⏱️</span>
            {meal.prepTime} mins
          </span>
          <span className="meta-item">
            <span className="meta-icon">⭐</span>
            {meal.rating.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};
