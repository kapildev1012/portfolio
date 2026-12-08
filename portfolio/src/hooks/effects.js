// Reusable effect hooks (see docs/EFFECTS.md).
// Every hook respects prefers-reduced-motion by jumping to the end state.
import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Counts from 0 up to `to` once the element scrolls into view.
 * Returns [ref, displayValue].
 */
export function useCountUp(to, { duration = 1600, decimals = 0 } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) { setValue(to); return; }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart: fast start, gentle landing
      setValue(to * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return [ref, value.toFixed(decimals)];
}

/**
 * Types `text` one character at a time once the element is in view.
 * Returns [ref, typedText, done].
 */
export function useTypewriter(text, { speed = 55, startDelay = 150 } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) { setCount(text.length); return; }
    let i = 0;
    let timer = setTimeout(function step() {
      i += 1;
      setCount(i);
      if (i < text.length) timer = setTimeout(step, speed + (text[i - 1] === ' ' ? speed : 0));
    }, startDelay);
    return () => clearTimeout(timer);
  }, [inView, text, speed, startDelay]);

  return [ref, text.slice(0, count), count >= text.length];
}

/** Live clock for a time zone, updated every second. */
export function useLiveClock(timeZone = 'Asia/Kolkata') {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      .format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return time;
}
