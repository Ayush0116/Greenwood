import React, { useRef, useState } from 'react';
import capabilities from '../../../motion/capabilities';
import './MaterialLoupe.css';

/**
 * MaterialLoupe
 * Circular magnifying inspection lens (~160px, 1.8x zoom) following the cursor
 * over selected joinery and texture photographs.
 * Pointer devices only; does not block clicks.
 */
export const MaterialLoupe = ({
  src,
  alt = '',
  zoom = 1.8,
  lensSize = 160,
  children,
  className = ''
}) => {
  const containerRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0, percentX: 50, percentY: 50 });

  const handlePointerEnter = () => {
    if (capabilities.isPointerFine && !capabilities.isReduced) {
      setIsActive(true);
    }
  };

  const handlePointerLeave = () => {
    setIsActive(false);
  };

  const handlePointerMove = (e) => {
    if (!containerRef.current || !isActive) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    setPos({ x, y, percentX, percentY });
  };

  return (
    <div
      ref={containerRef}
      className={`material-loupe-container ${className}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
    >
      {children || <img src={src} alt={alt} className="material-loupe-base" />}

      {/* Floating Loupe Lens */}
      {isActive && (
        <div
          className="material-loupe-lens"
          style={{
            width: `${lensSize}px`,
            height: `${lensSize}px`,
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            backgroundImage: `url(${src})`,
            backgroundPosition: `${pos.percentX}% ${pos.percentY}%`,
            backgroundSize: `${zoom * 100}%`
          }}
          aria-hidden="true"
        />
      )}
    </div>
  );
};

export default MaterialLoupe;
