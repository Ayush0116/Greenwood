import React, { useState } from 'react';
import useSceneProgress from '../../../motion/useSceneProgress';
import './LayoutSwitcher.css';

/**
 * LayoutSwitcher
 * Pinned kitchen layout presenter.
 * Scroll scrubs through the 5 architectural kitchen configurations:
 * L-shaped, U-shaped, Island, Parallel, Straight.
 * Features directional mask wipes and an interactive clickable layout index.
 */
export const LayoutSwitcher = ({ layouts = [] }) => {
  const [activeLayout, setActiveLayout] = useState(0);

  const { containerRef, targetRef } = useSceneProgress({
    smooth: true,
    onProgress: (raw) => {
      const idx = Math.min(layouts.length - 1, Math.floor(raw * layouts.length));
      setActiveLayout(idx);
    }
  });

  const jumpToLayout = (index) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = rect.top + scrollY + (index / (layouts.length - 1)) * totalHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  const current = layouts[activeLayout] || layouts[0];

  return (
    <div ref={containerRef} className="layout-switcher-scene">
      <div ref={targetRef} className="layout-switcher-stage">
        <div className="container layout-switcher-container">
          <div className="layout-switcher-grid">
            {/* Visual Stage with Directional Wipe */}
            <div className="layout-switcher-media">
              {layouts.map((layout, index) => (
                <div
                  key={index}
                  className={`layout-switcher-slide ${activeLayout === index ? 'is-active' : ''}`}
                >
                  <img src={layout.image} alt={layout.alt} loading="lazy" />
                  <span className="layout-switcher-badge">0{index + 1} / 0{layouts.length}</span>
                </div>
              ))}
              <div className="layout-switcher-wipe-line" aria-hidden="true" />
            </div>

            {/* Content & Layout Selector Index */}
            <div className="layout-switcher-info">
              <span className="eyebrow">Spatial Configurations</span>
              <h2 className="layout-switcher-title">{current.name}</h2>
              <p className="layout-switcher-desc">{current.description}</p>

              {/* Interactive Layout Index */}
              <div className="layout-switcher-nav" role="tablist" aria-label="Kitchen layouts">
                <span className="layout-switcher-nav-label">Select Layout:</span>
                <div className="layout-switcher-buttons">
                  {layouts.map((layout, idx) => (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      className={`layout-nav-btn ${activeLayout === idx ? 'is-active' : ''}`}
                      onClick={() => jumpToLayout(idx)}
                      aria-selected={activeLayout === idx}
                    >
                      <span className="layout-nav-btn__num">0{idx + 1}</span>
                      <span className="layout-nav-btn__name">{layout.name.replace(' Kitchen', '')}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LayoutSwitcher;
