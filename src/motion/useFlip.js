import { useLayoutEffect, useRef } from 'react';
import capabilities from './capabilities';

/**
 * useFlip
 * Native FLIP (First, Last, Invert, Play) hook for smooth grid filtering transitions.
 * Smoothly interpolates elements between position states without libraries.
 */
export function useFlip(dependency, itemSelector = '.project-card') {
  const containerRef = useRef(null);
  const positionsRef = useRef(new Map());

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || capabilities.isReduced) return;

    const items = Array.from(container.querySelectorAll(itemSelector));
    const firstPositions = positionsRef.current;

    // INVERT & PLAY: if we have previous positions recorded
    if (firstPositions.size > 0) {
      items.forEach((item) => {
        const id = item.getAttribute('data-id') || item.innerText;
        const first = firstPositions.get(id);
        if (!first) return;

        const last = item.getBoundingClientRect();
        const deltaX = first.left - last.left;
        const deltaY = first.top - last.top;

        if (deltaX !== 0 || deltaY !== 0) {
          // Invert
          item.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
          item.style.transition = 'none';

          // Force reflow
          void item.offsetHeight;

          // Play
          requestAnimationFrame(() => {
            item.style.transition = 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)';
            item.style.transform = 'translate3d(0, 0, 0)';

            const cleanUp = () => {
              item.style.transition = '';
              item.style.transform = '';
              item.removeEventListener('transitionend', cleanUp);
            };
            item.addEventListener('transitionend', cleanUp);
          });
        }
      });
    }

    // FIRST: Record new positions for next state update
    const newPositions = new Map();
    items.forEach((item) => {
      const id = item.getAttribute('data-id') || item.innerText;
      newPositions.set(id, item.getBoundingClientRect());
    });
    positionsRef.current = newPositions;
  }, [dependency, itemSelector]);

  return containerRef;
}

export default useFlip;
