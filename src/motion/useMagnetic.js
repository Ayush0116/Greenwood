import { useEffect, useRef } from 'react';
import capabilities from './capabilities';

/**
 * useMagnetic
 * Subtle attraction of interactive elements (like primary CTA buttons) towards cursor.
 * Max displacement ~6-8px, disabled on touch and reduced motion.
 */
export function useMagnetic(strength = 8) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!capabilities.isPointerFine || capabilities.isReduced) {
      return;
    }

    let isHovered = false;
    let rect = { left: 0, top: 0, width: 0, height: 0 };
    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const updateGeometry = () => {
      const r = el.getBoundingClientRect();
      rect = {
        left: r.left,
        top: r.top,
        width: r.width,
        height: r.height
      };
    };

    const handlePointerEnter = () => {
      isHovered = true;
      updateGeometry();
      loop();
    };

    const handlePointerLeave = () => {
      isHovered = false;
      targetX = 0;
      targetY = 0;
    };

    const handlePointerMove = (e) => {
      if (!isHovered) return;
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) / (rect.width / 2);
      const deltaY = (e.clientY - centerY) / (rect.height / 2);

      targetX = Math.max(-1, Math.min(1, deltaX)) * strength;
      targetY = Math.max(-1, Math.min(1, deltaY)) * strength;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;

      // Continue animating until settled near 0 when not hovered
      if (isHovered || Math.abs(currentX) > 0.1 || Math.abs(currentY) > 0.1) {
        rafId = requestAnimationFrame(loop);
      } else {
        el.style.transform = '';
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointerleave', handlePointerLeave);
    el.addEventListener('pointermove', handlePointerMove);

    return () => {
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointerleave', handlePointerLeave);
      el.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transform = '';
    };
  }, [strength]);

  return ref;
}

export default useMagnetic;
