import React from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './CameraDolly.css';

/**
 * CameraDolly
 * Pinned camera pull-back for Office Furniture.
 * Image begins cropped in on executive desk details (scale ~1.5)
 * and pulls back smoothly as the visitor scrolls, revealing the full workspace.
 * Architectural CAD-like guidelines animate over the edges.
 */
export const CameraDolly = ({
  image,
  alt = '',
  title,
  eyebrow,
  description,
  className = ''
}) => {
  const { containerRef, targetRef } = useSceneProgress({ smooth: true });

  return (
    <div ref={containerRef} className={`camera-dolly-scene ${className}`}>
      <div ref={targetRef} className="camera-dolly-stage">
        {/* Background Zooming Workspace */}
        <div className="camera-dolly-media">
          <img src={image} alt={alt} className="camera-dolly-img" />
          <div className="camera-dolly-scrim" />

          {/* Architectural Overlay Guidelines */}
          <div className="camera-dolly-gridlines" aria-hidden="true">
            <span className="gridline gridline--top" />
            <span className="gridline gridline--bottom" />
            <span className="gridline gridline--left" />
            <span className="gridline gridline--right" />
            <span className="gridline-tag">PLAN: SCALE 1:50</span>
          </div>
        </div>

        {/* Revealing Content Panel */}
        <div className="container camera-dolly-container">
          <div className="camera-dolly-card">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            <h2 className="camera-dolly-title">{title}</h2>
            <p className="camera-dolly-desc">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CameraDolly;
