import React, { useRef } from 'react';
import usePointerDepth from '../../../motion/usePointerDepth';
import './DepthStack.css';

/**
 * DepthStack Component
 * Multi-plane 3D stage with preserve-3d, subtle pointer tilt,
 * and an atmospheric Daylight illumination cursor follow layer.
 */
export const DepthStack = ({
  children,
  backgroundMedia,
  insetMedia,
  enableDaylight = true,
  className = ''
}) => {
  const containerRef = usePointerDepth({ maxTilt: 5 });
  const daylightRef = useRef(null);

  const handlePointerMove = (e) => {
    if (!enableDaylight || !daylightRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    daylightRef.current.style.setProperty('--spot-x', `${x}px`);
    daylightRef.current.style.setProperty('--spot-y', `${y}px`);
  };

  return (
    <div
      ref={containerRef}
      className={`depth-stack-container ${className}`}
      onPointerMove={handlePointerMove}
    >
      <div className="depth-stack-stage">
        {/* Plane 1: Background photo with soft scale */}
        {backgroundMedia && (
          <div className="depth-plane depth-plane--back" aria-hidden="true">
            {backgroundMedia}
            {enableDaylight && (
              <div ref={daylightRef} className="depth-daylight-scrim" />
            )}
          </div>
        )}

        {/* Plane 2: Floating Inset Frame */}
        {insetMedia && (
          <div className="depth-plane depth-plane--inset" aria-hidden="true">
            {insetMedia}
          </div>
        )}

        {/* Plane 3: Foreground Content / Typography */}
        <div className="depth-plane depth-plane--front">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DepthStack;
