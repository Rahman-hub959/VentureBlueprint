import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * SmoothScrollManager
 * - Provides buttery-smooth 60/120fps wheel gliding for discrete desktop mouse wheels
 *   so users don't have to spin the wheel multiple times to scroll across sections.
 * - Preserves native trackpad/touchpad inertia (small continuous deltas), pinch-zoom,
 *   keyboard scrolling, and inner scrollable containers (tables, modals, dropdowns).
 * - Resets scroll cleanly to top on route navigation (or scrolls smoothly to #hash).
 */
export const SmoothScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  // Route & hash scroll handling
  useEffect(() => {
    if (hash) {
      const targetEl = document.getElementById(hash.slice(1));
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash]);

  // Smooth discrete mouse-wheel scrolling
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let isAnimating = false;

    const getMaxScroll = () =>
      Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

    // Check if an ancestor element can itself scroll vertically in deltaY direction
    const hasScrollableParent = (startEl: EventTarget | null, deltaY: number): boolean => {
      let el = startEl instanceof HTMLElement ? startEl : null;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        const canScroll =
          (overflowY === "auto" || overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight + 2;

        if (canScroll) {
          if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) {
            return true;
          }
          if (deltaY < 0 && el.scrollTop > 1) {
            return true;
          }
        }
        el = el.parentElement;
      }
      return false;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.5) {
        window.scrollTo(0, targetY);
        currentY = targetY;
        isAnimating = false;
        rafId = null;
        return;
      }

      // Frame-rate independent smooth exponential glide (~60/120fps)
      const ease = 1 - Math.pow(0.0012, dt);
      currentY += diff * ease;
      window.scrollTo(0, currentY);

      rafId = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      // Allow browser zoom (Ctrl + Wheel) & pure horizontal scroll
      if (e.ctrlKey || Math.abs(e.deltaY) < 1) return;

      // Preserve native trackpad/touchpad precision (small/fractional deltas)
      const isDiscreteWheel =
        e.deltaMode !== 0 ||
        (Math.abs(e.deltaY) >= 40 && Math.abs(e.deltaX) < 10);
      if (!isDiscreteWheel) return;

      // Do not hijack inner scrollable lists, modals, or tables
      if (hasScrollableParent(e.target, e.deltaY)) return;

      e.preventDefault();

      // Normalize delta (deltaMode 1 = lines, 2 = pages)
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

      // Boost discrete wheel distance slightly (1.4x) so pages scroll effortlessly
      const scaledDelta = delta * 1.4;

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      targetY = Math.max(0, Math.min(getMaxScroll(), targetY + scaledDelta));

      if (!isAnimating) {
        isAnimating = true;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopAnimation = () => {
      if (isAnimating) {
        isAnimating = false;
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
      currentY = window.scrollY;
      targetY = window.scrollY;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (["PageUp", "PageDown", "Home", "End", "ArrowUp", "ArrowDown", " "].includes(e.key)) {
        stopAnimation();
      }
    };

    const onNativeScroll = () => {
      // Sync if scrollbar dragged, PageDown pressed, or anchor jumped
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown, { passive: true });
    window.addEventListener("pointerdown", stopAnimation, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", stopAnimation);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return null;
};
