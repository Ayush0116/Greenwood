import React from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './SlidingPanels.css';

/**
 * SlidingPanels
 * Horizontal sliding shutter sequence for Wardrobes.
 * Left and right panels slide apart like smooth wardrobe tracks,
 * revealing the internal accessories and organization behind.
 */
export const SlidingPanels = ({
  coverImage,
  children,
  className = ''
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth: true });

  return (
    <div ref={containerRef} className={`sliding-panels-scene ${className}`}>
      <div ref={targetRef} className="sliding-panels-stage">
        <div className="container sliding-panels-container">
          <div className="sliding-panels-frame">
            {/* Inner Content */}
            <div className="sliding-panels-interior">
              {children}
            </div>

            {/* Left Sliding Shutter */}
            <div
              className="sliding-shutter sliding-shutter--left"
              style={{ backgroundImage: `url(${coverImage})` }}
              aria-hidden="true"
            />

            {/* Right Sliding Shutter */}
            <div
              className="sliding-shutter sliding-shutter--right"
              style={{ backgroundImage: `url(${coverImage})` }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlidingPanels;
