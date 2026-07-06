import React from 'react';
import './CategoryCard.css';

interface CategoryCardProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  onClick: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  id,
  name,
  description,
  icon,
  onClick,
}) => {
  // Render a beautiful premium line-art SVG icon depending on the icon string
  const renderIcon = () => {
    const strokeProps = {
      stroke: 'currentColor',
      strokeWidth: '1.75',
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
      fill: 'none',
    };

    switch (icon) {
      case 'breakfast':
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <circle cx="12" cy="12" r="9" {...strokeProps} />
            <path d="M 8,12 C 8,14 16,14 16,12" {...strokeProps} />
            <path d="M 12,8 Q 14,10 12,12 Q 10,14 12,16" {...strokeProps} />
            <circle cx="12" cy="12" r="3" {...strokeProps} />
          </svg>
        );
      case 'lunch':
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <path d="M3 12h18" {...strokeProps} />
            <path d="M12 3v18" {...strokeProps} />
            <rect x="5" y="5" width="14" height="14" rx="2" {...strokeProps} />
            <circle cx="9" cy="9" r="1.5" fill="currentColor" />
            <circle cx="15" cy="15" r="1.5" fill="currentColor" />
          </svg>
        );
      case 'dinner':
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <path d="M6 3v18M18 3v18" {...strokeProps} />
            <circle cx="12" cy="12" r="6" {...strokeProps} />
            <path d="M12 9v6" {...strokeProps} />
            <path d="M9 12h6" {...strokeProps} />
          </svg>
        );
      case 'beverages':
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <path d="M17 8h1a4 4 0 1 1 0 8h-1" {...strokeProps} />
            <path d="M5 8h12v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" {...strokeProps} />
            <path d="M9 2v6" {...strokeProps} />
            <path d="M13 2v6" {...strokeProps} />
          </svg>
        );
      case 'desserts':
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <path d="M12 2a4 4 0 0 1 4 4v2H8V6a4 4 0 0 1 4-4Z" {...strokeProps} />
            <path d="M4 14h16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" {...strokeProps} />
            <path d="M4 10h16v4H4Z" {...strokeProps} />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" width="32" height="32" className="category-icon-svg">
            <circle cx="12" cy="12" r="10" {...strokeProps} />
            <path d="M8 12h8M12 8v8" {...strokeProps} />
          </svg>
        );
    }
  };

  return (
    <button
      className="category-card animate-scale-in"
      onClick={onClick}
      aria-label={`View ${name} meals`}
    >
      <div className="category-card-inner">
        <div className={`category-icon-wrapper icon-${id}`}>
          {renderIcon()}
        </div>
        <h3 className="category-name">{name}</h3>
        <p className="category-desc">{description}</p>
        <span className="category-cta">Explore dishes ↗</span>
      </div>
    </button>
  );
};
