/**
 * smoothScroll.js
 * ─────────────────────────────────────────────────────────
 * Centralised Lenis smooth-scroll helper for Arun Engineers.
 *
 * Usage (in any page or component):
 *   import { useSmoothScroll } from '../../utils/smoothScroll';
 *
 *   const MyPage = () => {
 *     useSmoothScroll();   // ← just call this hook at the top
 *     return <div>...</div>;
 *   };
 *
 * The hook is safe to call multiple times — it shares the same
 * singleton instance and is reference-counted, so Lenis is only
 * created once and destroyed when the last consumer unmounts.
 * ─────────────────────────────────────────────────────────
 */

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── Singleton state ──────────────────────────────────────
let lenisInstance = null;
let rafId = null;
let refCount = 0;

function createLenis() {
  if (lenisInstance) return;

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,
    infinite: false,
  });

  // Keep GSAP ScrollTrigger in sync with Lenis
  lenisInstance.on('scroll', ScrollTrigger.update);

  // Drive Lenis via native RAF (avoids double-tick with GSAP ticker)
  const raf = (time) => {
    lenisInstance.raf(time);
    rafId = requestAnimationFrame(raf);
  };
  rafId = requestAnimationFrame(raf);
}

function destroyLenis() {
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

// ── Public hook ──────────────────────────────────────────
export function useSmoothScroll() {
  useEffect(() => {
    refCount += 1;
    createLenis();

    return () => {
      refCount -= 1;
      if (refCount <= 0) {
        destroyLenis();
        refCount = 0;
      }
    };
  }, []);
}

// ── Direct access to the Lenis instance (optional) ───────
export function getLenis() {
  return lenisInstance;
}
