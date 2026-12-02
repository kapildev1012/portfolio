import { useEffect, useRef } from 'react';

/**
 * Pulls its child toward the cursor when the cursor is nearby.
 *
 * Writes the transform straight to the DOM once per animation frame instead
 * of calling setState on every mousemove anywhere on the page (the old
 * version re-rendered React continuously while the mouse moved).
 */
const Magnet = ({
  children,
  padding = 100,
  disabled = false,
  magnetStrength = 2,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.5s ease-in-out',
  wrapperClassName = '',
  innerClassName = '',
  ...props
}) => {
  const magnetRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const inner = innerRef.current;
    if (!inner) return;

    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    if (disabled || !finePointer) {
      inner.style.transform = 'translate3d(0,0,0)';
      return;
    }

    let raf = 0;
    let lastEvent = null;
    let active = false;

    const update = () => {
      raf = 0;
      const el = magnetRef.current;
      if (!el || !lastEvent) return;
      const { left, top, width, height } = el.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const near =
        Math.abs(centerX - lastEvent.clientX) < width / 2 + padding &&
        Math.abs(centerY - lastEvent.clientY) < height / 2 + padding;

      if (near) {
        if (!active) inner.style.transition = activeTransition;
        active = true;
        const x = (lastEvent.clientX - centerX) / magnetStrength;
        const y = (lastEvent.clientY - centerY) / magnetStrength;
        inner.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      } else if (active) {
        active = false;
        inner.style.transition = inactiveTransition;
        inner.style.transform = 'translate3d(0,0,0)';
      }
    };

    const onMove = (e) => {
      lastEvent = e;
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [padding, disabled, magnetStrength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={magnetRef}
      className={wrapperClassName}
      style={{ position: 'relative', display: 'inline-block' }}
      {...props}
    >
      <div
        ref={innerRef}
        className={innerClassName}
        style={{ transform: 'translate3d(0,0,0)', transition: inactiveTransition }}
      >
        {children}
      </div>
    </div>
  );
};

export default Magnet;
