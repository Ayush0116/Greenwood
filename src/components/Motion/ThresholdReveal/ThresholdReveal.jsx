import React from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './ThresholdReveal.css';

/**
 * ThresholdReveal
 * Pinned architectural doorway transition.
 * An aperture opens inside the current section's frame, revealing the next room through it.
 * Uses clip-path driven by scroll progress with subtle frame border drawing.
 */
export const ThresholdReveal = ({
  outgoingContent,
  incomingContent,
  id,
  className = ''
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth: true });

  return (
    <div ref={containerRef} id={id} className={`threshold-scene ${className}`}>
      <div ref={targetRef} className="threshold-stage">
        {/* Outgoing Scene */}
        <div className="threshold-layer threshold-layer--outgoing">
          {outgoingContent}
        </div>

        {/* Incoming Scene with Aperture Clip-Path */}
        <div className="threshold-layer threshold-layer--incoming">
          <div className="threshold-aperture-frame" aria-hidden="true" />
          <div className="threshold-incoming-inner">
            {incomingContent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThresholdReveal;
