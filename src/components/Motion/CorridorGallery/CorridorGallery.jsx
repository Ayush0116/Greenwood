import React, { useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '../../../assets/icons';
import './CorridorGallery.css';

/**
 * CorridorGallery
 * Horizontal inspiration gallery with 3D perspective curvature (rotateY up to 18deg).
 * Preserves keyboard focus, arrow controls, and click-to-lightbox accessibility.
 */
export const CorridorGallery = ({ items = [], onSelect }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = direction === 'left' ? -380 : 380;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="corridor-gallery">
      {/* Scroll controls */}
      <div className="corridor-controls">
        <button
          type="button"
          className="corridor-arrow"
          onClick={() => scroll('left')}
          aria-label="Scroll gallery left"
        >
          <ChevronLeftIcon size={20} />
        </button>
        <button
          type="button"
          className="corridor-arrow"
          onClick={() => scroll('right')}
          aria-label="Scroll gallery right"
        >
          <ChevronRightIcon size={20} />
        </button>
      </div>

      {/* 3D Curved Track */}
      <div
        ref={scrollRef}
        className="corridor-track"
        tabIndex={0}
        role="region"
        aria-label="Design inspiration 3D gallery"
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            className="corridor-card"
            onClick={() => onSelect(index)}
            onKeyDown={(e) => { if (e.key === 'Enter') onSelect(index); }}
            tabIndex={0}
            role="button"
            aria-label={`View ${item.title}`}
          >
            <div className="corridor-card__media">
              <img src={item.image} alt={item.alt} loading="lazy" />
              <span className="corridor-card__tag">{item.category}</span>
            </div>
            <div className="corridor-card__info">
              <h3 className="corridor-card__title">{item.title}</h3>
              <p className="corridor-card__desc">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CorridorGallery;
