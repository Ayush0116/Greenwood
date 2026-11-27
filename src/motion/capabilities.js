/**
 * Central Reactive Capability Detection for Greenwood Kitchen Motion System
 * Tracks reduced motion, fine pointer/hover, and viewport size categories.
 */

class CapabilityManager {
  constructor() {
    this.listeners = new Set();
    this.state = {
      reducedMotion: false,
      finePointer: true,
      viewport: 'desktop' // 'mobile' | 'tablet' | 'desktop'
    };

    if (typeof window !== 'undefined') {
      this.init();
    }
  }

  init() {
    this.motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    this.update();

    this.motionQuery.addEventListener('change', () => this.handleMediaChange());
    this.pointerQuery.addEventListener('change', () => this.handleMediaChange());
    window.addEventListener('resize', () => this.handleResize(), { passive: true });
  }

  update() {
    const width = window.innerWidth;
    let vp = 'desktop';
    if (width < 768) {
      vp = 'mobile';
    } else if (width < 1024) {
      vp = 'tablet';
    }

    this.state = {
      reducedMotion: this.motionQuery ? this.motionQuery.matches : false,
      finePointer: this.pointerQuery ? this.pointerQuery.matches : true,
      viewport: vp
    };
  }

  handleMediaChange() {
    this.update();
    this.notify();
  }

  handleResize() {
    const prevVp = this.state.viewport;
    this.update();
    if (prevVp !== this.state.viewport) {
      this.notify();
    }
  }

  notify() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  get isReduced() {
    return this.state.reducedMotion;
  }

  get isPointerFine() {
    return this.state.finePointer;
  }

  get isMobile() {
    return this.state.viewport === 'mobile';
  }
}

export const capabilities = new CapabilityManager();
export default capabilities;
