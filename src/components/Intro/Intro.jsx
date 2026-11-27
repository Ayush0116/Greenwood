import React, { useState, useEffect, useRef } from 'react';
import './Intro.css';

/**
 * Intro Animation Component
 * Plays ONCE per session on initial entry.
 * Sequence:
 * 1. Warm-white full-screen overlay.
 * 2. Letter-by-letter reveal of "GREENWOOD KITCHEN" (fade + translateY) staggered at ~80ms.
 * 3. Tagline "Crafting Spaces. Creating Homes." gently fades in.
 * 4. At ~2 seconds, smoothly transitions upward and unmounts cleanly.
 * Respects prefers-reduced-motion and provides an accessible skip action.
 */
export const Intro = ({ onComplete }) => {
  const [shouldRender, setShouldRender] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const timerRef = useRef(null);

  const brandName = 'GREENWOOD KITCHEN';
  const tagline = 'Crafting Spaces. Creating Homes.';

  useEffect(() => {
    // Check sessionStorage
    try {
      const hasSeen = sessionStorage.getItem('gw_intro_played');
      if (hasSeen === 'true') {
        if (onComplete) onComplete();
        return;
      }
    } catch {
      // Ignore sessionStorage errors in strict private browsing
    }

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      try {
        sessionStorage.setItem('gw_intro_played', 'true');
      } catch {}
      if (onComplete) onComplete();
      return;
    }

    // Play intro
    setShouldRender(true);
    document.body.style.overflow = 'hidden';

    // Sequence timer: start exit at ~2.1s
    timerRef.current = setTimeout(() => {
      triggerExit();
    }, 2200);

    // Keydown listener for Skip (Escape or Enter)
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, []);

  const triggerExit = () => {
    setIsExiting(true);
    try {
      sessionStorage.setItem('gw_intro_played', 'true');
    } catch {}

    setTimeout(() => {
      setShouldRender(false);
      document.body.style.overflow = '';
      if (onComplete) onComplete();
    }, 600); // 600ms exit transition
  };

  if (!shouldRender) return null;

  return (
    <div
      className={`intro-overlay ${isExiting ? 'intro-overlay--exit' : ''}`}
      role="dialog"
      aria-label="Welcome to Greenwood Kitchen"
      aria-modal="true"
    >
      <div className="intro-container">
        {/* Screen reader full name */}
        <span className="sr-only">Greenwood Crafting Spaces. Creating Homes.</span>

        {/* Animated letter-by-letter brand title */}
        <h1 className="intro-title" aria-hidden="true">
          {brandName.split('').map((char, index) => {
            const isSpace = char === ' ';
            return (
              <span
                key={index}
                className={`intro-letter ${isSpace ? 'intro-letter--space' : ''}`}
                style={{ animationDelay: `${index * 80}ms` }}
              >
                {isSpace ? '\u00A0' : char}
              </span>
            );
          })}
        </h1>

        {/* Tagline */}
        <p className="intro-tagline" aria-hidden="true">
          {tagline}
        </p>
      </div>

      {/* Accessible skip button */}
      <button
        type="button"
        className="intro-skip-btn"
        onClick={triggerExit}
        aria-label="Skip introductory animation"
      >
        Skip intro &rarr;
      </button>
    </div>
  );
};

export default Intro;
