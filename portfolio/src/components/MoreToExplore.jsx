import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import kapilPortrait from '../assets/kapil_portrait.webp';

// Fixed pattern so the preview grid looks like an activity graph without data
const PREVIEW_LEVELS = [0,1,2,0,3,1,0,2,4,1,0,0,2,3,1,2,0,1,3,4,2,0,1,0,2,1,3,2];
const LEVEL_BG = ['bg-white/[0.07]', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400'];

function Card({ to, preview, title, text, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={to} className="group block">
        <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-zinc-200 shadow-sm transition-shadow duration-700 group-hover:shadow-2xl group-hover:shadow-black/10">
          <div className="h-full w-full transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            {preview}
          </div>
          <span className="project-cta absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white shadow-xl transition-all duration-500">
            <ArrowUpRight size={20} strokeWidth={2.5} aria-hidden="true" />
          </span>
        </div>
        <h3 className="mt-6 inline-block text-xl sm:text-2xl font-black tracking-tight text-black border-b-2 border-black/80 pb-0.5 group-hover:border-indigo-500 transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-zinc-600 text-sm md:text-base leading-relaxed max-w-md">{text}</p>
      </Link>
    </motion.div>
  );
}

const SkillsPreview = () => (
  <div className="flex h-full w-full flex-col justify-between bg-[#0d1117] p-5 sm:p-7 text-white">
    <div className="flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
        <Github size={12} aria-hidden="true" /> Live activity
      </span>
      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" /> Sync
      </span>
    </div>
    <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1 sm:gap-1.5" aria-hidden="true">
      {PREVIEW_LEVELS.map((l, i) => <span key={i} className={`aspect-square rounded-[3px] ${LEVEL_BG[l]}`} />)}
    </div>
    <div className="flex flex-wrap gap-1.5 pr-14" aria-hidden="true">
      {['React', 'Node.js', 'MongoDB', 'Next.js', 'Tailwind'].map((t) => (
        <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] sm:text-[11px] text-white/70">{t}</span>
      ))}
    </div>
  </div>
);

const AboutPreview = () => (
  <div className="flex h-full w-full items-center gap-5 sm:gap-7 bg-gradient-to-br from-indigo-50 via-white to-fuchsia-50 p-5 sm:p-8">
    <img src={kapilPortrait} alt="" className="h-24 w-24 sm:h-32 sm:w-32 shrink-0 rounded-2xl object-cover shadow-lg" loading="lazy" decoding="async" />
    <ol className="relative flex-1 space-y-3 border-l border-zinc-300 pl-4" aria-hidden="true">
      {[['2023 – now', 'Founder, Zippin'], ['2023 – 2027', 'B.Tech CSE, HPTU'], ['2021', 'Class XII, Science']].map(([y, t]) => (
        <li key={y} className="relative">
          <span className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-indigo-500" />
          <p className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-zinc-400">{y}</p>
          <p className="text-[12px] sm:text-sm font-semibold text-zinc-800">{t}</p>
        </li>
      ))}
    </ol>
  </div>
);

export default function MoreToExplore() {
  return (
    <section id="explore" className="relative w-full bg-white text-black pb-16 md:pb-24">
      <div className="section-wrap">
        <div className="flex items-center gap-4 mb-8 md:mb-12">
          <div className="h-[1px] w-12 bg-black/20" aria-hidden="true" />
          <h2 className="text-black/45 text-[10px] md:text-xs font-black uppercase tracking-[0.6em]">More to explore</h2>
        </div>
        <div className="grid gap-12 md:gap-8 md:grid-cols-2">
          <Card
            i={0}
            to="/skills"
            preview={<SkillsPreview />}
            title="Skills & live GitHub activity"
            text="My full technical stack and live coding activity pulled straight from GitHub."
          />
          <Card
            i={1}
            to="/about"
            preview={<AboutPreview />}
            title="About & journey"
            text="Where I'm from, what I've built with Zippin, and my experience, education and leadership."
          />
        </div>
      </div>
    </section>
  );
}
