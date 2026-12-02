// Shared smooth-scroll helpers.
// App.jsx registers the single Lenis instance here so every component
// (navbar, dock, footer, CTAs) scrolls through Lenis instead of fighting it
// with native `scrollIntoView({ behavior: 'smooth' })`.

let lenisInstance = null;

export function setLenis(instance) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

const NAV_OFFSET = -80;

export function scrollToId(id, { offset = NAV_OFFSET, immediate = false } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  // Sections above the target can still be loading (lazy chunks) or rendering
  // (content-visibility), which moves the target mid-scroll. After landing,
  // check where it ended up and correct, a few times if needed.
  let corrections = 0;
  const settle = () => {
    const delta = el.getBoundingClientRect().top + offset;
    if (Math.abs(delta) > 4 && corrections++ < 6) {
      // Lenis caches the page height; re-measure so it can reach the target
      lenisInstance?.resize?.();
      if (lenisInstance) lenisInstance.scrollTo(el, { offset, duration: 0.35, onComplete: () => setTimeout(settle, 120) });
      else { window.scrollTo({ top: window.scrollY + delta }); setTimeout(settle, 150); }
    }
  };
  if (lenisInstance) {
    lenisInstance.resize?.();
    lenisInstance.scrollTo(el, {
      offset,
      ...(immediate ? { immediate: true } : { duration: 1.1 }),
      onComplete: () => setTimeout(settle, 120),
    });
    if (immediate) setTimeout(settle, 150);
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
    setTimeout(settle, immediate ? 150 : 900);
  }
}

export function scrollToTop() {
  if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.1 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}

/** Freeze / unfreeze page scrolling (e.g. while the mobile menu is open). */
export function lockScroll(locked) {
  if (lenisInstance) {
    if (locked) lenisInstance.stop();
    else lenisInstance.start();
  }
  document.documentElement.style.overflow = locked ? 'hidden' : '';
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/** True only for devices with a real mouse (not phones/tablets). */
export function hasFinePointer() {
  return typeof window !== 'undefined' &&
    window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
}
