import { useEffect, useRef } from 'react';
import motionEngine from './motionEngine';
import capabilities from './capabilities';

/**
 * useSceneProgress
 * Tracks scroll progress through a pinned scene container (height > 100vh).
 * Calculates 0.0 -> 1.0 progress and writes --progress directly to the node style.
 * Supports smoothstep easing and reduces/skips when prefers-reduced-motion is active.
 */
export function useSceneProgress(options = {}) {
  const containerRef = useRef(null);
  const targetRef = useRef(null); // the element that receives the CSS variables

  useEffect(() => {
    const container = containerRef.current;
    const target = targetRef.current || container;
    if (!container || !target) return;

    if (capabilities.isReduced) {
      target.style.setProperty('--progress', '1');
      return;
    }

    let top = 0;
    let height = 0;

    const updateGeometry = () => {
      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY;
      top = rect.top + scrollY;
      height = container.offsetHeight;
    };

    updateGeometry();

    const id = `scene_${Math.random().toString(36).substring(2, 9)}`;

    motionEngine.register(id, {
      element: container,
      updateGeometry,
      update: ({ scrollY, viewportHeight }) => {
        const totalDistance = height - viewportHeight;
        if (totalDistance <= 0) {
          target.style.setProperty('--progress', '0');
          return;
        }

        const distanceScrolled = scrollY - top;
        const rawProgress = Math.max(0, Math.min(1, distanceScrolled / totalDistance));

        // Smoothstep interpolation option for organic acceleration & deceleration
        const easedProgress = options.smooth
          ? rawProgress * rawProgress * (3 - 2 * rawProgress)
          : rawProgress;

        target.style.setProperty('--progress', easedProgress.toFixed(4));
        target.style.setProperty('--raw-progress', rawProgress.toFixed(4));

        if (options.onProgress) {
          options.onProgress(rawProgress, easedProgress);
        }
      }
    });

    return () => {
      motionEngine.unregister(id);
    };
  }, [options.smooth]);

  return { containerRef, targetRef };
}

export default useSceneProgress;
