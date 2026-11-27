import React from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './CabinetDoors.css';

/**
 * CabinetDoors
 * Hinged vertical panel reveal for Wardrobes.
 * 2 to 4 vertical panels rotate on alternating Y hinges,
 * opening like bespoke wardrobe doors to reveal the internal layout behind.
 */
export const CabinetDoors = ({
  coverImage,
  revealedContent,
  className = ''
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth: true });

  return (
    <div ref={containerRef} className={`cabinet-doors-scene ${className}`}>
      <div ref={targetRef} className="cabinet-doors-stage">
        <div className="container cabinet-doors-container">
          <div className="cabinet-doors-frame">
            {/* The revealed inner space */}
            <div className="cabinet-revealed-space">
              {revealedContent}
            </div>

            {/* Left Door Panel */}
            <div
              className="cabinet-door-leaf cabinet-door-leaf--left"
              style={{ backgroundImage: `url(${coverImage})` }}
              aria-hidden="true"
            >
              <div className="cabinet-door-handle cabinet-door-handle--left" />
            </div>

            {/* Right Door Panel */}
            <div
              className="cabinet-door-leaf cabinet-door-leaf--right"
              style={{ backgroundImage: `url(${coverImage})` }}
              aria-hidden="true"
            >
              <div className="cabinet-door-handle cabinet-door-handle--right" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CabinetDoors;
