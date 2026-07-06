import React from 'react';
import './Badge.css';

export type BadgeType = 'spicy' | 'vegan' | 'vegetarian' | 'chef' | 'popular' | 'new' | 'default';

interface BadgeProps {
  type: BadgeType;
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ type, children }) => {
  const getIcon = () => {
    switch (type) {
      case 'spicy': return '🌶️';
      case 'vegan': return '🌱';
      case 'vegetarian': return '🥗';
      case 'chef': return '👨‍🍳';
      case 'popular': return '🔥';
      case 'new': return '✨';
      default: return null;
    }
  };

  return (
    <span className={`badge-pill badge-${type}`} role="status">
      {getIcon() && <span className="badge-icon">{getIcon()}</span>}
      <span className="badge-text">{children}</span>
    </span>
  );
};
