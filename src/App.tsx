import React, { useState } from 'react';
import { useHashRouter } from './hooks/useHashRouter';
import { useFavorites } from './hooks/useFavorites';
import { ToastProvider, useToast } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './views/HomeView';
import { MealsView } from './views/MealsView';
import { MealDetailsView } from './views/MealDetailsView';
import { FavoritesView } from './views/FavoritesView';
import menuData from './data/menu.json';

// AppContent separates logic from context providers to allow hooks utilization
const AppContent: React.FC = () => {
  const { currentView, navigate } = useHashRouter();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { showToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleFavoriteWithToast = (id: string, name: string) => {
    const isNowFav = !favorites.includes(id);
    toggleFavorite(id);
    showToast(
      isNowFav
        ? `Added "${name}" to your favorites ❤️`
        : `Removed "${name}" from favorites 🤍`,
      isNowFav ? 'success' : 'info'
    );
  };

  const handleSearchFocus = () => {
    // If user interacts with search bar outside the menu grid, auto-route them to the menu listing
    if (currentView.type !== 'category') {
      navigate('category/all');
    }
  };

  const renderActiveView = () => {
    switch (currentView.type) {
      case 'home':
        return (
          <HomeView
            restaurant={menuData.restaurant}
            categories={menuData.categories}
            onNavigate={navigate}
          />
        );
      case 'category':
        return (
          <MealsView
            meals={menuData.meals as any}
            categories={menuData.categories}
            currentCategoryId={currentView.categoryId}
            favorites={favorites}
            onToggleFavorite={handleToggleFavoriteWithToast}
            onMealClick={(id) => navigate(`meal/${id}`)}
            searchQuery={searchQuery}
          />
        );
      case 'meal':
        const selectedMeal = menuData.meals.find((m) => m.id === currentView.mealId);
        if (!selectedMeal) {
          return (
            <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Dish Not Found</h2>
              <p style={{ color: 'var(--text-secondary)', margin: '16px 0' }}>
                We couldn't retrieve the specific menu item you're looking for.
              </p>
              <button
                className="btn btn-primary"
                onClick={() => navigate('home')}
                style={{ marginTop: '12px' }}
              >
                Return to Home
              </button>
            </div>
          );
        }
        return (
          <MealDetailsView
            meal={selectedMeal as any}
            allMeals={menuData.meals as any}
            categories={menuData.categories}
            isFav={isFavorite(selectedMeal.id)}
            onToggleFavorite={handleToggleFavoriteWithToast}
            onMealClick={(id) => navigate(`meal/${id}`)}
            onBackToCategory={(catId) => navigate(`category/${catId}`)}
          />
        );
      case 'favorites':
        return (
          <FavoritesView
            meals={menuData.meals as any}
            favorites={favorites}
            onToggleFavorite={handleToggleFavoriteWithToast}
            onMealClick={(id) => navigate(`meal/${id}`)}
            onExploreMenu={() => navigate('category/all')}
          />
        );
      default:
        return (
          <HomeView
            restaurant={menuData.restaurant}
            categories={menuData.categories}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <>
      <Navbar
        currentViewType={currentView.type}
        favoriteCount={favorites.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchFocus={handleSearchFocus}
        onNavigate={navigate}
      />
      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {renderActiveView()}
      </main>
      <Footer restaurant={menuData.restaurant} onNavigate={navigate} />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <ToastProvider>
      <AppContent />
    </ToastProvider>
  );
};

export default App;
