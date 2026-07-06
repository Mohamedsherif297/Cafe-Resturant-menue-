import React, { useMemo } from 'react';
import { ImageCarousel } from '../components/ImageCarousel';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useToast } from '../components/Toast';
import { FoodIllustration } from '../components/FoodIllustration';
import './MealDetailsView.css';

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
  nutrition: {
    protein: string;
    carbs: string;
    fat: string;
    fiber: string;
  };
  isVegetarian: boolean;
  isVegan: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  isChefRecommended: boolean;
  isAvailable: boolean;
  suggestedMeals: string[];
}

interface MealDetailsViewProps {
  meal: Meal;
  allMeals: Meal[];
  categories: Array<{ id: string; name: string }>;
  isFav: boolean;
  onToggleFavorite: (id: string, name: string) => void;
  onMealClick: (id: string) => void;
  onBackToCategory: (categoryId: string) => void;
}

export const MealDetailsView: React.FC<MealDetailsViewProps> = ({
  meal,
  allMeals,
  categories,
  isFav,
  onToggleFavorite,
  onMealClick,
  onBackToCategory,
}) => {
  const { showToast } = useToast();

  const categoryName = useMemo(() => {
    const found = categories.find((c) => c.id === meal.categoryId);
    return found ? found.name : meal.categoryId;
  }, [meal.categoryId, categories]);

  // Find suggested meals from JSON references
  const suggestions = useMemo(() => {
    return meal.suggestedMeals
      .map((sugId) => allMeals.find((m) => m.id === sugId))
      .filter((m): m is Meal => !!m);
  }, [meal.suggestedMeals, allMeals]);

  const handleShareClick = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#meal/${meal.id}`;
    navigator.clipboard.writeText(shareUrl).then(
      () => {
        showToast('Link copied! Share this premium dish with friends.', 'success');
      },
      () => {
        showToast('Unable to copy sharing link.', 'warning');
      }
    );
  };

  return (
    <div className="meal-details-view container animate-fade">
      {/* Breadcrumb / Back Navigation */}
      <nav className="details-breadcrumb" aria-label="Breadcrumb">
        <button onClick={() => onBackToCategory(meal.categoryId)} className="breadcrumb-back-btn">
          ← Back to {categoryName}
        </button>
      </nav>

      {/* Main Grid: Details Layout */}
      <div className="details-grid-layout">
        {/* Left Side: Massive visual carousel card */}
        <div className="details-visual-pane">
          <div className="details-carousel-wrapper">
            <ImageCarousel dishId={meal.id} images={meal.images} />
          </div>
        </div>

        {/* Right Side: Informative stats & controls */}
        <div className="details-info-pane">
          <div className="details-header">
            <div className="details-tags">
              <span className="details-category-pill" onClick={() => onBackToCategory(meal.categoryId)}>
                {categoryName}
              </span>
              {meal.isChefRecommended && <Badge type="chef">Chef Recommended</Badge>}
              {meal.isPopular && <Badge type="popular">Popular Selection</Badge>}
              {meal.isSpicy && <Badge type="spicy">Spicy</Badge>}
              {meal.isVegetarian && <Badge type="vegetarian">Vegetarian</Badge>}
              {meal.isVegan && <Badge type="vegan">Vegan</Badge>}
            </div>

            <h1 className="details-title">{meal.name}</h1>
            <span className="details-price">${meal.price.toFixed(2)}</span>
          </div>

          <p className="details-description">{meal.description}</p>

          {/* Quick Specifications */}
          <div className="details-meta-specs">
            <div className="spec-card">
              <span className="spec-label">Preparation Time</span>
              <span className="spec-value">⏱️ {meal.prepTime} mins</span>
            </div>
            {meal.calories && (
              <div className="spec-card">
                <span className="spec-label">Calories</span>
                <span className="spec-value">🔥 {meal.calories} kcal</span>
              </div>
            )}
            <div className="spec-card">
              <span className="spec-label">Availability</span>
              <span className={`spec-value ${meal.isAvailable ? 'text-available' : 'text-unavailable'}`}>
                {meal.isAvailable ? '● Ready to Order' : '○ Out of stock'}
              </span>
            </div>
          </div>

          {/* Nutrition Section */}
          <div className="details-nutrition">
            <h3 className="section-subtitle-small">Nutritional Profile</h3>
            <div className="nutrition-stats-grid">
              <div className="nutri-stat">
                <span className="nutri-val">{meal.nutrition.protein}</span>
                <span className="nutri-label">Protein</span>
              </div>
              <div className="nutri-stat">
                <span className="nutri-val">{meal.nutrition.carbs}</span>
                <span className="nutri-label">Carbs</span>
              </div>
              <div className="nutri-stat">
                <span className="nutri-val">{meal.nutrition.fat}</span>
                <span className="nutri-label">Fat</span>
              </div>
              <div className="nutri-stat">
                <span className="nutri-val">{meal.nutrition.fiber}</span>
                <span className="nutri-label">Fiber</span>
              </div>
            </div>
          </div>

          {/* Interactive Ingredients Check List */}
          <div className="details-ingredients">
            <h3 className="section-subtitle-small">Ingredients</h3>
            <p className="ingredients-helper-text">Select ingredients to customize or filter out items:</p>
            <div className="ingredients-list">
              {meal.ingredients.map((ing, idx) => (
                <label key={idx} className="ingredient-item" htmlFor={`ing-${idx}`}>
                  <input type="checkbox" defaultChecked id={`ing-${idx}`} className="ingredient-checkbox" />
                  <span className="ingredient-custom-box">✓</span>
                  <span className="ingredient-name">{ing}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Interaction Actions */}
          <div className="details-action-buttons">
            <Button
              variant={isFav ? 'secondary' : 'primary'}
              size="lg"
              onClick={() => onToggleFavorite(meal.id, meal.name)}
              className="flex-action-btn"
            >
              {isFav ? '❤️ Saved to Favorites' : '🤍 Add to Favorites'}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={handleShareClick}
              className="share-action-btn"
              aria-label="Share this dish"
            >
              🔗 Share Dish
            </Button>
          </div>
        </div>
      </div>

      {/* Suggested Meals "You May Also Like" carousel footer */}
      {suggestions.length > 0 && (
        <section className="suggested-section" aria-labelledby="suggestions-title">
          <div className="suggested-header">
            <h2 id="suggestions-title" className="suggested-title">You May Also Like</h2>
            <span className="suggested-nav-tip">Swipe or scroll horizontally →</span>
          </div>

          <div className="suggested-scroll-track">
            {suggestions.map((sugMeal) => (
              <div
                key={sugMeal.id}
                className="suggested-card animate-scale-in"
                onClick={() => onMealClick(sugMeal.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onMealClick(sugMeal.id);
                  }
                }}
              >
                <div className="suggested-card-visual">
                  <FoodIllustration dishId={sugMeal.id} variant={0} />
                </div>
                <div className="suggested-card-content">
                  <h4 className="suggested-card-title">{sugMeal.name}</h4>
                  <span className="suggested-card-price">${sugMeal.price.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
