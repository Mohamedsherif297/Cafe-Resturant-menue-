import React, { useState, useEffect, useMemo } from 'react';
import { MealCard } from '../components/MealCard';
import { Filters } from '../components/Filters';
import type { FilterState } from '../components/Filters';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { SectionTitle } from '../components/SectionTitle';
import './MealsView.css';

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

interface MealsViewProps {
  meals: Meal[];
  categories: Array<{ id: string; name: string }>;
  currentCategoryId: string;
  favorites: string[];
  onToggleFavorite: (id: string, name: string) => void;
  onMealClick: (id: string) => void;
  searchQuery: string;
}

export const MealsView: React.FC<MealsViewProps> = ({
  meals,
  categories,
  currentCategoryId,
  favorites,
  onToggleFavorite,
  onMealClick,
  searchQuery,
}) => {
  // Determine global max limits to configure filter slider scales
  const { maxPriceLimit, maxPrepLimit } = useMemo(() => {
    let price = 50;
    let prep = 30;
    meals.forEach((m) => {
      if (m.price > price) price = m.price;
      if (m.prepTime > prep) prep = m.prepTime;
    });
    return { maxPriceLimit: price, maxPrepLimit: prep };
  }, [meals]);

  const [filters, setFilters] = useState<FilterState>(() => ({
    categoryId: currentCategoryId || 'all',
    maxPrice: maxPriceLimit,
    maxPrepTime: maxPrepLimit,
    isVegetarian: false,
    isVegan: false,
    isSpicy: false,
    isPopular: false,
    isNewest: false,
  }));

  // Synchronize router-driven category selection changes
  useEffect(() => {
    setFilters((prev) => ({ ...prev, categoryId: currentCategoryId || 'all' }));
  }, [currentCategoryId]);

  // Loading skeleton pulse transition when filters or search inputs change
  const [isDelaying, setIsDelaying] = useState(false);
  useEffect(() => {
    setIsDelaying(true);
    const handler = setTimeout(() => setIsDelaying(false), 500);
    return () => clearTimeout(handler);
  }, [
    filters.categoryId,
    filters.maxPrice,
    filters.maxPrepTime,
    filters.isVegetarian,
    filters.isVegan,
    filters.isSpicy,
    filters.isPopular,
    filters.isNewest,
    searchQuery,
  ]);

  // Filter computations
  const filteredMeals = useMemo(() => {
    return meals.filter((meal) => {
      // Category filter match
      if (filters.categoryId !== 'all' && meal.categoryId !== filters.categoryId) {
        return false;
      }

      // Search matching logic (Check against Name, Description, Category, and Ingredients)
      if (searchQuery) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = meal.name.toLowerCase().includes(query);
        const matchesDesc = meal.description.toLowerCase().includes(query);
        const matchesCategory = meal.categoryId.toLowerCase().includes(query);
        const matchesIngredients = meal.ingredients.some((ing) =>
          ing.toLowerCase().includes(query)
        );

        if (!matchesName && !matchesDesc && !matchesCategory && !matchesIngredients) {
          return false;
        }
      }

      // Slider boundary checks
      if (meal.price > filters.maxPrice) return false;
      if (meal.prepTime > filters.maxPrepTime) return false;

      // Dietary checks
      if (filters.isVegetarian && !meal.isVegetarian) return false;
      if (filters.isVegan && !meal.isVegan) return false;
      if (filters.isSpicy && !meal.isSpicy) return false;
      if (filters.isPopular && !meal.isPopular) return false;
      if (filters.isNewest && !meal.isNewest) return false;

      return true;
    });
  }, [meals, filters, searchQuery]);

  const selectedCategoryName = useMemo(() => {
    if (filters.categoryId === 'all') return 'All Culinary Delights';
    const found = categories.find((c) => c.id === filters.categoryId);
    return found ? `${found.name} Selection` : 'Menu Selection';
  }, [filters.categoryId, categories]);

  return (
    <div className="meals-view-container container animate-fade">
      <SectionTitle
        title={selectedCategoryName}
        subtitle="Explore Our Cuisine"
      />

      <div className="meals-view-layout">
        {/* Left Side: Filter Control Panel */}
        <aside className="meals-sidebar">
          <Filters
            filters={filters}
            setFilters={setFilters}
            categories={categories}
            maxPriceLimit={maxPriceLimit}
            maxPrepLimit={maxPrepLimit}
          />
        </aside>

        {/* Right Side: Meals Grid */}
        <main className="meals-main">
          {isDelaying ? (
            <LoadingSkeleton count={6} />
          ) : filteredMeals.length > 0 ? (
            <div className="meals-grid">
              {filteredMeals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  isFav={favorites.includes(meal.id)}
                  onToggleFavorite={onToggleFavorite}
                  onClick={onMealClick}
                />
              ))}
            </div>
          ) : (
            <div className="no-meals-found animate-scale-in">
              <span className="no-meals-icon">🍽️</span>
              <h3>No dishes match your preferences</h3>
              <p>Try resetting filters or adjusting search terms to explore other options.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
