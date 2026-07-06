import React from 'react';
import './LoadingSkeleton.css';

interface LoadingSkeletonProps {
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ count = 6 }) => {
  const skeletons = Array.from({ length: count });

  return (
    <div className="skeleton-grid" role="status" aria-busy="true" aria-label="Loading dishes">
      {skeletons.map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-image-wrapper skeleton-pulse"></div>
          <div className="skeleton-info">
            <div className="skeleton-header">
              <div className="skeleton-title skeleton-pulse"></div>
              <div className="skeleton-price skeleton-pulse"></div>
            </div>
            <div className="skeleton-desc skeleton-pulse"></div>
            <div className="skeleton-desc-short skeleton-pulse"></div>
            <div className="skeleton-meta">
              <div className="skeleton-meta-item skeleton-pulse"></div>
              <div className="skeleton-meta-item skeleton-pulse"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
