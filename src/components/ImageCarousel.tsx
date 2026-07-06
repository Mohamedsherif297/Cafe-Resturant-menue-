import React, { useState, useRef } from 'react';
import { FoodIllustration } from './FoodIllustration';
import './ImageCarousel.css';

interface ImageCarouselProps {
  dishId: string;
  images: string[];
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({ dishId, images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.stopPropagation();
    setCurrentIndex(index);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    
    // Threshold of 50px to prevent accidental triggers
    if (diff > 50) {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    } else if (diff < -50) {
      e.stopPropagation();
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className="image-carousel"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-label="Food illustration slideshow"
    >
      {/* Slider track wrapper */}
      <div className="carousel-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {images.map((_, index) => (
          <div key={index} className="carousel-slide">
            <FoodIllustration dishId={dishId} variant={index} />
          </div>
        ))}
      </div>

      {/* Desktop Arrows */}
      <button
        className="carousel-arrow arrow-left"
        onClick={handlePrev}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        className="carousel-arrow arrow-right"
        onClick={handleNext}
        aria-label="Next slide"
      >
        ›
      </button>

      {/* Bottom dots indicator */}
      <div className="carousel-indicators">
        {images.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={(e) => handleDotClick(e, index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
