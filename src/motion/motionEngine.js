/**
 * Greenwood Kitchen Central Motion Engine
 * Single requestAnimationFrame loop, single passive scroll, resize & pointer listeners.
 * Gated by IntersectionObserver; batches geometry reads and writes directly to CSS custom properties.
 * Zero React state updates on scroll/pointer frames.
 */

class MotionEngine {
  constructor() {
    this.subscribers = new Map(); // id -> subscriber config
    this.isRunning = false;
    this.rafId = null;

    this.pointerX = 0;
    this.pointerY = 0;
    this.targetPointerX = 0;
    this.targetPointerY = 0;

    this.scrollY = 0;
    this.viewportWidth = 0;
    this.viewportHeight = 0;

    this.observer = null;

    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  init() {
    this.viewportWidth = window.innerWidth;
    this.viewportHeight = window.innerHeight;
    this.scrollY = window.scrollY;

    // Single shared IntersectionObserver
    this.observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        for (const [id, sub] of this.subscribers) {
          if (sub.element === entry.target) {
            sub.isVisible = entry.isIntersecting;
            if (sub.onVisibilityChange) {
              sub.onVisibilityChange(entry.isIntersecting);
            }
          }
        }
      }
      this.checkActive();
    }, {
      root: null,
      rootMargin: '100px 0px 100px 0px',
      threshold: [0, 0.1, 0.5, 1.0]
    });

    window.addEventListener('scroll', this.handleScroll, { passive: true });
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
  }

  handleScroll = () => {
    this.scrollY = window.scrollY;
    this.checkActive();
  };

  handleResize = () => {
    this.viewportWidth = window.innerWidth;
    this.viewportHeight = window.innerHeight;
    // Refresh cached geometry for all subscribers
    for (const [, sub] of this.subscribers) {
      if (sub.element && sub.updateGeometry) {
        sub.updateGeometry(this.viewportWidth, this.viewportHeight);
      }
    }
    this.checkActive();
  };

  handlePointerMove = (e) => {
    // Normalised pointer coordinates: -1 to 1 across viewport
    this.targetPointerX = (e.clientX / this.viewportWidth) * 2 - 1;
    this.targetPointerY = (e.clientY / this.viewportHeight) * 2 - 1;
    this.checkActive();
  };

  register(id, config) {
    // config: { element, update, updateGeometry, isVisible, needsPointer, onVisibilityChange }
    const sub = {
      ...config,
      isVisible: true // initial assumption until observer fires
    };

    if (sub.element && this.observer) {
      this.observer.observe(sub.element);
      if (sub.updateGeometry) {
        sub.updateGeometry(this.viewportWidth, this.viewportHeight);
      }
    }

    this.subscribers.set(id, sub);
    this.checkActive();
  }

  unregister(id) {
    const sub = this.subscribers.get(id);
    if (sub && sub.element && this.observer) {
      this.observer.unobserve(sub.element);
    }
    this.subscribers.delete(id);
    this.checkActive();
  }

  checkActive() {
    let hasWork = false;
    for (const [, sub] of this.subscribers) {
      if (sub.isVisible) {
        hasWork = true;
        break;
      }
    }

    if (hasWork && !this.isRunning) {
      this.isRunning = true;
      this.rafId = requestAnimationFrame(this.tick);
    } else if (!hasWork && this.isRunning) {
      this.isRunning = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }
  }

  tick = () => {
    // Smooth lerp pointer (factor 0.09)
    this.pointerX += (this.targetPointerX - this.pointerX) * 0.09;
    this.pointerY += (this.targetPointerY - this.pointerY) * 0.09;

    const frameData = {
      scrollY: this.scrollY,
      viewportWidth: this.viewportWidth,
      viewportHeight: this.viewportHeight,
      pointerX: this.pointerX,
      pointerY: this.pointerY
    };

    // Execute visible subscribers
    for (const [, sub] of this.subscribers) {
      if (sub.isVisible && sub.update) {
        sub.update(frameData);
      }
    }

    if (this.isRunning) {
      this.rafId = requestAnimationFrame(this.tick);
    }
  };
}

export const motionEngine = new MotionEngine();
export default motionEngine;
