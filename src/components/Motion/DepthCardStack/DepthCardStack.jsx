import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useSceneProgress from '../../../motion/useSceneProgress';
import { ArrowRightIcon } from '../../../assets/icons';
import './DepthCardStack.css';

/**
 * DepthCardStack
 * Pinned 3D card sequence for the 3 core services:
 * Modular Kitchen, Wardrobes, Office Furniture.
 * Cards sequence along the Z-axis driven by scroll progress.
 * Real 01 / 02 / 03 indicators let visitors track and jump.
 */
export const DepthCardStack = ({ services = [] }) => {
  const [activeCard, setActiveCard] = useState(0);

  const { containerRef, targetRef } = useSceneProgress({
    smooth: true,
    onProgress: (raw) => {
      // 3 items: 0..0.33 -> 0, 0.33..0.66 -> 1, 0.66..1.0 -> 2
      const step = Math.min(services.length - 1, Math.floor(raw * services.length));
      setActiveCard(step);
    }
  });

  const jumpToService = (index) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scrollY = window.scrollY;
    const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = rect.top + scrollY + (index / (services.length - 1)) * totalHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <div ref={containerRef} className="depth-card-stack-scene">
      <div ref={targetRef} className="depth-card-stack-stage">
        <div className="container depth-card-stack-container">
          <div className="depth-card-stack-header">
            <span className="eyebrow">Specialised Solutions</span>
            <h2 className="depth-card-stack-title">The Three Core Pillars of Our Craft</h2>
            
            {/* Navigational 01/02/03 Jump Controls */}
            <div className="depth-card-stack-pills" role="tablist" aria-label="Service stack progress">
              {services.map((svc, idx) => (
                <button
                  key={svc.id}
                  type="button"
                  role="tab"
                  className={`depth-card-pill ${activeCard === idx ? 'is-active' : ''}`}
                  onClick={() => jumpToService(idx)}
                  aria-selected={activeCard === idx}
                >
                  <span className="depth-card-pill__num">0{idx + 1}</span>
                  <span className="depth-card-pill__name">{svc.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 3D Stack Viewport */}
          <div className="depth-card-stack-viewport">
            {services.map((service, index) => {
              // Calculate relative offset from current active card
              const offset = index - activeCard;
              return (
                <div
                  key={service.id}
                  className={`depth-service-card ${activeCard === index ? 'is-focused' : ''} depth-service-card--offset-${offset}`}
                  style={{ '--card-offset': offset }}
                >
                  <div className="depth-service-card__media">
                    <img
                      src={service.heroImage}
                      alt={service.heroAlt}
                      loading="lazy"
                    />
                    <div className="depth-service-card__scrim" />
                    <span className="depth-service-card__badge">0{index + 1}</span>
                  </div>

                  <div className="depth-service-card__body">
                    <span className="eyebrow">Service Discipline</span>
                    <h3 className="depth-service-card__heading">{service.title}</h3>
                    <p className="depth-service-card__desc">{service.shortDescription}</p>

                    <ul className="depth-service-card__highlights">
                      {service.highlights.slice(0, 3).map((hl, i) => (
                        <li key={i}>{hl}</li>
                      ))}
                    </ul>

                    <Link to={service.slug} className="depth-service-card__link">
                      <span>Explore {service.title} Details</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepthCardStack;
