import React from 'react';
import './Filters.css';

export interface FilterState {
  categoryId: string;
  maxPrice: number;
  maxPrepTime: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isSpicy: boolean;
  isPopular: boolean;
  isNewest: boolean;
}

interface FiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  categories: Array<{ id: string; name: string }>;
  maxPriceLimit: number;
  maxPrepLimit: number;
}

export const Filters: React.FC<FiltersProps> = ({
  filters,
  setFilters,
  categories,
  maxPriceLimit,
  maxPrepLimit,
}) => {
  const handleCategoryChange = (catId: string) => {
    setFilters((prev) => ({ ...prev, categoryId: catId }));
  };

  const handleSliderChange = (key: 'maxPrice' | 'maxPrepTime', val: number) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const handleToggleChange = (key: keyof Omit<FilterState, 'categoryId' | 'maxPrice' | 'maxPrepTime'>) => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetFilters = () => {
    setFilters({
      categoryId: 'all',
      maxPrice: maxPriceLimit,
      maxPrepTime: maxPrepLimit,
      isVegetarian: false,
      isVegan: false,
      isSpicy: false,
      isPopular: false,
      isNewest: false,
    });
  };

  return (
    <div className="filters-panel glass-effect" role="search" aria-label="Menu Filters">
      <div className="filters-header">
        <h3 className="filters-title">Filter Menu</h3>
        <button className="filters-reset-btn" onClick={resetFilters}>Reset</button>
      </div>

      {/* Categories Selector */}
      <div className="filter-group">
        <h4 className="filter-group-title">Categories</h4>
        <div className="category-filter-list">
          <button
            className={`category-filter-btn ${filters.categoryId === 'all' ? 'active' : ''}`}
            onClick={() => handleCategoryChange('all')}
          >
            All Items
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`category-filter-btn ${filters.categoryId === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders Section */}
      <div className="filter-group">
        <div className="slider-header">
          <h4 className="filter-group-title">Max Price</h4>
          <span className="slider-value">${filters.maxPrice.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="5"
          max={maxPriceLimit}
          step="0.5"
          value={filters.maxPrice}
          onChange={(e) => handleSliderChange('maxPrice', parseFloat(e.target.value))}
          className="filter-slider"
          aria-label="Maximum Price"
        />
      </div>

      <div className="filter-group">
        <div className="slider-header">
          <h4 className="filter-group-title">Max Prep Time</h4>
          <span className="slider-value">{filters.maxPrepTime} mins</span>
        </div>
        <input
          type="range"
          min="3"
          max={maxPrepLimit}
          step="1"
          value={filters.maxPrepTime}
          onChange={(e) => handleSliderChange('maxPrepTime', parseInt(e.target.value))}
          className="filter-slider"
          aria-label="Maximum Preparation Time"
        />
      </div>

      {/* Dietary Flags Toggles */}
      <div className="filter-group">
        <h4 className="filter-group-title">Dietary & Status</h4>
        <div className="toggles-grid">
          <label className="toggle-label" htmlFor="filter-veg">
            <input
              id="filter-veg"
              type="checkbox"
              checked={filters.isVegetarian}
              onChange={() => handleToggleChange('isVegetarian')}
              className="toggle-checkbox"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">🥗 Vegetarian</span>
          </label>

          <label className="toggle-label" htmlFor="filter-vegan">
            <input
              id="filter-vegan"
              type="checkbox"
              checked={filters.isVegan}
              onChange={() => handleToggleChange('isVegan')}
              className="toggle-checkbox"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">🌱 Vegan</span>
          </label>

          <label className="toggle-label" htmlFor="filter-spicy">
            <input
              id="filter-spicy"
              type="checkbox"
              checked={filters.isSpicy}
              onChange={() => handleToggleChange('isSpicy')}
              className="toggle-checkbox"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">🌶️ Spicy</span>
          </label>

          <label className="toggle-label" htmlFor="filter-popular">
            <input
              id="filter-popular"
              type="checkbox"
              checked={filters.isPopular}
              onChange={() => handleToggleChange('isPopular')}
              className="toggle-checkbox"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">🔥 Popular</span>
          </label>

          <label className="toggle-label" htmlFor="filter-new">
            <input
              id="filter-new"
              type="checkbox"
              checked={filters.isNewest}
              onChange={() => handleToggleChange('isNewest')}
              className="toggle-checkbox"
            />
            <span className="toggle-custom"></span>
            <span className="toggle-text">✨ Newest</span>
          </label>
        </div>
      </div>
    </div>
  );
};
