import { useEffect, useRef } from 'react';
import motionEngine from './motionEngine';
import capabilities from './capabilities';

/**
 * useViewProgress
 * Calculates 0.0 -> 1.0 progress of an element as it crosses the viewport.
 * 0 = top of element hits bottom of viewport
 * 1 = bottom of element exits top of viewport
 * Writes --view-progress, --view-enter (0..1 as it enters), and --view-exit to element styles.
 */
export function useViewProgress(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (capabilities.isReduced) {
      el.style.setProperty('--view-progress', '0.5');
      el.style.setProperty('--view-enter', '1');
      return;
    }

    let top = 0;
    let height = 0;

    const updateGeometry = () => {
      const rect = el.getBoundingClientRect();
      const scrollY = window.scrollY;
      top = rect.top + scrollY;
      height = el.offsetHeight;
    };

    updateGeometry();

    const id = `view_${Math.random().toString(36).substring(2, 9)}`;

    motionEngine.register(id, {
      element: el,
      updateGeometry,
      update: ({ scrollY, viewportHeight }) => {
        const start = top - viewportHeight;
        const end = top + height;
        const total = end - start;

        if (total <= 0) return;

        const current = scrollY - start;
        const progress = Math.max(0, Math.min(1, current / total));

        // Enter progress (0 -> 1 as element moves from bottom of screen to centered/fully in view)
        const enterDistance = Math.min(viewportHeight, height);
        const enterProgress = Math.max(0, Math.min(1, (scrollY - start) / enterDistance));

        el.style.setProperty('--view-progress', progress.toFixed(4));
        el.style.setProperty('--view-enter', enterProgress.toFixed(4));

        if (options.onUpdate) {
          options.onUpdate(progress, enterProgress);
        }
      }
    });

    return () => {
      motionEngine.unregister(id);
    };
  }, []);

  return ref;
}

export default useViewProgress;
