import { motion } from 'framer-motion';
import ScrollRevealText from './effects/ScrollRevealText';
import { useCountUp } from '../hooks/effects';
import { SKILL_COUNT } from '../data/skills';

// Numbers come from Kapil's resume; keep them in sync with it.
const STATS = [
  { value: 5, suffix: '+', text: 'production apps delivered for real clients through Zippin Full-Stack Solutions' },
  { value: 2, suffix: '', text: 'food-chain clients (Hotspot and Wellfire) running the inventory system I built', accent: true },
  { value: 500, suffix: '+', text: 'students took part in the HPTU Tech Fest that I hosted and organised' },
  { value: SKILL_COUNT, suffix: '', text: 'technologies across frontend, backend, data and deployment' },
];

function Stat({ value, suffix, text, accent, i }) {
  const [ref, shown] = useCountUp(value, { duration: value > 50 ? 1800 : 1200 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
      // hard offset shadow: a flat "sticker" card rather than a soft glow
      className={`rounded-2xl border p-6 md:p-7 transition-transform duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 ${
        accent
          ? 'bg-indigo-500 border-indigo-300 text-white shadow-[6px_6px_0_#c4b5fd]'
          : 'bg-[#111827] border-white/15 text-white shadow-[6px_6px_0_rgba(129,140,248,0.55)]'
      }`}
    >
      <p className="text-5xl md:text-6xl font-black tracking-tight tabular-nums">
        {shown}
        <span className={accent ? 'text-white/80' : 'text-indigo-300'}>{suffix}</span>
      </p>
      <p className={`mt-3 text-sm md:text-[15px] leading-relaxed ${accent ? 'text-white/90' : 'text-white/60'}`}>{text}</p>
    </motion.div>
  );
}

export default function Highlights() {
  return (
    <section id="highlights" className="relative w-full bg-[#0c1120] py-20 md:py-28 overflow-hidden">
      <div className="section-wrap">
        <ScrollRevealText
          className="max-w-4xl text-[clamp(1.6rem,4.2vw,3.1rem)] font-bold leading-[1.2] tracking-tight text-white"
          text="I build software people actually use: inventory systems for cafés, online stores for restaurants and dashboards for gyms. Every project starts as a real business problem and ends up live, in someone's daily work."
          highlight={['real', 'live']}
        />
        <div className="mt-14 md:mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => <Stat key={s.text} {...s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
