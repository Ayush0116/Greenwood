import React from 'react';
import usePointerDepth from '../../../motion/usePointerDepth';
import './TiltMedia.css';

/**
 * TiltMedia
 * Smooth 3D tilt on fine pointer devices (max 6deg) with a dynamic warm sheen overlay.
 * Automatically falls back to flat on mobile/touch and reduced motion.
 */
export const TiltMedia = ({
  children,
  className = '',
  maxTilt = 6,
  sheen = true,
  onClick,
  ...props
}) => {
  const tiltRef = usePointerDepth({ maxTilt });

  return (
    <div
      ref={tiltRef}
      className={`tilt-media-wrapper ${className}`}
      onClick={onClick}
      {...props}
    >
      <div className="tilt-media-inner">
        {children}
        {sheen && <div className="tilt-media-sheen" aria-hidden="true" />}
      </div>
    </div>
  );
};

export default TiltMedia;
