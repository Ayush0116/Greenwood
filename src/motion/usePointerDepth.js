import { useEffect, useRef } from 'react';
import motionEngine from './motionEngine';
import capabilities from './capabilities';

/**
 * usePointerDepth
 * Smoothly tracks pointer position relative to element or viewport.
 * Writes normalized values (-1 to 1) to CSS custom properties:
 * --mx, --my (pointer offsets)
 * --deg-x, --deg-y (calibrated tilt angles)
 * Zero React state renders during mouse move.
 */
export function usePointerDepth(options = {}) {
  const ref = useRef(null);
  const maxTilt = options.maxTilt || 6; // max degrees

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!capabilities.isPointerFine || capabilities.isReduced) {
      el.style.setProperty('--mx', '0');
      el.style.setProperty('--my', '0');
      el.style.setProperty('--deg-x', '0deg');
      el.style.setProperty('--deg-y', '0deg');
      return;
    }

    let isHovered = false;
    let rect = { left: 0, top: 0, width: 0, height: 0 };
    let localTargetX = 0;
    let localTargetY = 0;
    let localX = 0;
    let localY = 0;

    const updateGeometry = () => {
      const r = el.getBoundingClientRect();
      rect = {
        left: r.left + window.scrollX,
        top: r.top + window.scrollY,
        width: r.width,
        height: r.height
      };
    };

    updateGeometry();

    const handlePointerEnter = () => {
      isHovered = true;
      updateGeometry();
    };

    const handlePointerLeave = () => {
      isHovered = false;
      localTargetX = 0;
      localTargetY = 0;
    };

    const handlePointerMove = (e) => {
      if (!isHovered) return;
      const x = e.clientX - (rect.left - window.scrollX);
      const y = e.clientY - (rect.top - window.scrollY);
      // Map to -1 to 1
      localTargetX = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
      localTargetY = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));
    };

    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointerleave', handlePointerLeave);
    el.addEventListener('pointermove', handlePointerMove);

    const id = `ptr_${Math.random().toString(36).substring(2, 9)}`;

    motionEngine.register(id, {
      element: el,
      updateGeometry,
      update: () => {
        // Lerp towards target
        localX += (localTargetX - localX) * 0.1;
        localY += (localTargetY - localY) * 0.1;

        // Inverted for natural physical tilt (tilt away on hover or towards cursor)
        const tiltX = -localY * maxTilt;
        const tiltY = localX * maxTilt;

        el.style.setProperty('--mx', localX.toFixed(4));
        el.style.setProperty('--my', localY.toFixed(4));
        el.style.setProperty('--deg-x', `${tiltX.toFixed(2)}deg`);
        el.style.setProperty('--deg-y', `${tiltY.toFixed(2)}deg`);
      }
    });

    return () => {
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('pointermove', handlePointerMove);
      motionEngine.unregister(id);
    };
  }, [maxTilt]);

  return ref;
}

export default usePointerDepth;
