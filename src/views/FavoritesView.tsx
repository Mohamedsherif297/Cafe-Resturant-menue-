import React, { useMemo } from 'react';
import { MealCard } from '../components/MealCard';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import './FavoritesView.css';

interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  prepTime: number;
  calories: number;
  categoryId: string;
  images: string[];
  ingredients: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  isNewest: boolean;
  isChefRecommended: boolean;
}

interface FavoritesViewProps {
  meals: Meal[];
  favorites: string[];
  onToggleFavorite: (id: string, name: string) => void;
  onMealClick: (id: string) => void;
  onExploreMenu: () => void;
}

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  meals,
  favorites,
  onToggleFavorite,
  onMealClick,
  onExploreMenu,
}) => {
  const favoriteMeals = useMemo(() => {
    return meals.filter((meal) => favorites.includes(meal.id));
  }, [meals, favorites]);

  return (
    <div className="favorites-view container animate-fade">
      <SectionTitle
        title="Your Saved Dishes"
        subtitle="Favorites Library"
      />

      {favoriteMeals.length > 0 ? (
        <div className="favorites-grid">
          {favoriteMeals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              isFav={true}
              onToggleFavorite={onToggleFavorite}
              onClick={onMealClick}
            />
          ))}
        </div>
      ) : (
        <div className="favorites-empty animate-scale-in">
          <span className="empty-heart-icon">❤️</span>
          <h3>Your favorites list is empty</h3>
          <p>Tap the heart icon on any dish card while browsing our menu to build your curated list.</p>
          <Button variant="primary" size="md" onClick={onExploreMenu}>
            Explore Menu
          </Button>
        </div>
      )}
    </div>
  );
};
