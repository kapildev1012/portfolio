import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Words fill in from faint to full colour as you scroll past the paragraph.
 * `highlight` is a list of words to mark with an accent once revealed.
 */
function Word({ children, progress, range, highlighted }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.25em] ${highlighted ? 'text-indigo-300' : ''}`}
    >
      {children}
    </motion.span>
  );
}

export default function ScrollRevealText({ text, highlight = [], className = '' }) {
  const ref = useRef(null);
  // 0 when the paragraph's top reaches 85% of the viewport, 1 when its
  // bottom reaches 45% — the reveal happens while it's comfortably readable.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  const marks = new Set(highlight.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const bare = w.replace(/[^\w-]/g, '').toLowerCase();
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]} highlighted={marks.has(bare)}>
            <span aria-hidden="true">{w}</span>
          </Word>
        );
      })}
    </p>
  );
}
