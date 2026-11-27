import React from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './BlueprintReveal.css';

/**
 * BlueprintReveal Component for Process
 * An original architectural line elevation drawing traces its lines
 * via stroke-dashoffset driven by scroll, and dissolves into the finished interior.
 */
export const BlueprintReveal = ({
  completedImage,
  alt = 'Completed interior space',
  className = ''
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth: true });

  return (
    <div ref={containerRef} className={`blueprint-scene ${className}`}>
      <div ref={targetRef} className="blueprint-stage">
        <div className="container blueprint-container">
          <div className="blueprint-frame">
            {/* The real completed room photography */}
            <div className="blueprint-photo-layer">
              <img src={completedImage} alt={alt} className="blueprint-real-img" />
              <div className="blueprint-photo-scrim" />
            </div>

            {/* Hand-authored generic architectural CAD line elevation */}
            <div className="blueprint-drawing-layer" aria-hidden="true">
              <svg
                viewBox="0 0 800 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="blueprint-svg"
              >
                {/* Wall & Ceiling outlines */}
                <rect x="40" y="40" width="720" height="420" stroke="#7A7F5A" strokeWidth="2" strokeDasharray="6 4" />
                <line x1="40" y1="380" x2="760" y2="380" stroke="#3E5A45" strokeWidth="2.5" />
                
                {/* Base modular cabinetry */}
                <rect x="100" y="240" width="600" height="140" stroke="#3E5A45" strokeWidth="2" />
                <line x1="250" y1="240" x2="250" y2="380" stroke="#3E5A45" strokeWidth="1.5" />
                <line x1="400" y1="240" x2="400" y2="380" stroke="#3E5A45" strokeWidth="1.5" />
                <line x1="550" y1="240" x2="550" y2="380" stroke="#3E5A45" strokeWidth="1.5" />
                
                {/* Upper wall cabinets */}
                <rect x="100" y="100" width="600" height="90" stroke="#7A7F5A" strokeWidth="1.5" />
                <line x1="300" y1="100" x2="300" y2="190" stroke="#7A7F5A" strokeWidth="1.5" />
                <line x1="500" y1="100" x2="500" y2="190" stroke="#7A7F5A" strokeWidth="1.5" />
                
                {/* Countertop line & sink outline */}
                <line x1="80" y1="236" x2="720" y2="236" stroke="#A87C54" strokeWidth="3" />
                <rect x="430" y="245" width="90" height="24" stroke="#A87C54" strokeWidth="1.5" />
                
                {/* Technical dimension markers */}
                <line x1="100" y1="410" x2="700" y2="410" stroke="#A87C54" strokeWidth="1" />
                <line x1="100" y1="405" x2="100" y2="415" stroke="#A87C54" strokeWidth="1" />
                <line x1="700" y1="405" x2="700" y2="415" stroke="#A87C54" strokeWidth="1" />
                <text x="400" y="425" fill="#A87C54" fontSize="12" fontFamily="sans-serif" textAnchor="middle">
                  ELEVATION A-A — MODULAR RUN: 3600 MM
                </text>
              </svg>
            </div>

            {/* Stage text overlay */}
            <div className="blueprint-overlay-text">
              <span className="eyebrow">Design to Execution</span>
              <h3 className="blueprint-title">From Concept Blueprint to Living Reality</h3>
              <p className="blueprint-desc">
                Accurate millimeter engineering translates digital specifications into seamless physical cabinetry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlueprintReveal;
