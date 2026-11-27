import React from 'react';
import useSceneProgress from '../../motion/useSceneProgress';
import './CinematicScene.css';

/**
 * CinematicScene
 * Pinned sticky stage container for Tier 1 signature scroll-scrubbed scenes.
 * Renders an outer wrapper with extra scroll travel (default 200vh),
 * and an inner sticky viewport (100svh).
 * Directly writes --progress (0 to 1) to the sticky stage.
 */
export const CinematicScene = ({
  children,
  height = '200vh',
  mobileHeight = '140vh',
  className = '',
  smooth = true,
  id,
  onProgress
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth, onProgress });

  return (
    <div
      ref={containerRef}
      id={id}
      className={`cinematic-scene ${className}`}
      style={{
        '--scene-height': height,
        '--scene-mobile-height': mobileHeight
      }}
    >
      <div ref={targetRef} className="cinematic-scene__stage">
        {children}
      </div>
    </div>
  );
};

export default CinematicScene;
