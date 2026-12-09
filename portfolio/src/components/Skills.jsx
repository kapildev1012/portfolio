import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { VelocityText } from './ScrollVelocity';
import SkillIcon from './SkillIcon';
import SkillKeyboard from './effects/SkillKeyboard';
import { SKILL_GROUPS, SKILL_COUNT } from '../data/skills';

// Two marquee rows built from the shared skills list
const byGroup = (...names) => SKILL_GROUPS.filter((g) => names.includes(g.group)).flatMap((g) => g.items);
const ROW_ONE = byGroup('Languages & Core', 'Frontend & UI', 'Motion & 3D');
const ROW_TWO = byGroup('Backend & APIs', 'Databases', 'Data & AI', 'Tools & Deployment');

const SkillCard = ({ item }) => {
  const { name, hex: color } = item;
  return (
    <motion.div
      whileHover={{ scale: 1.08, zIndex: 50 }}
      className="group relative flex flex-col items-center justify-center p-4 md:p-5 min-w-[104px] sm:min-w-[120px] md:min-w-[150px] rounded-2xl md:rounded-3xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-colors duration-500 mx-1.5 md:mx-3"
    >
      {/* Decorative Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl pointer-events-none"
        style={{ backgroundColor: color }}
      />
      
      <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-12 md:h-12 mb-3 md:mb-4 transition-transform duration-500 group-hover:scale-110 text-base md:text-xl">
        <SkillIcon item={item} theme="dark" />
      </div>
      
      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/55 group-hover:text-white transition-colors">
        {name}
      </span>
    </motion.div>
  );
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full py-20 md:py-32 overflow-hidden bg-[#0c1120]"
    >
      {/* Background Kinetic Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10 w-full">
        <header className="px-6 sm:px-10 md:px-16 lg:px-24 max-w-7xl mx-auto mb-12 md:mb-20 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-indigo-400 text-xs font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4"
          >
            Kinetic_Stack
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[clamp(2.25rem,8vw,6rem)] font-black text-white tracking-tighter uppercase leading-[0.85]"
          >
            Engineering<br /> <span className="text-white/25">The Performance.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2"
          >
            <p className="text-white/55 text-sm md:text-base">{SKILL_COUNT} technologies I build with</p>
            <Link
              to="/skills"
              className="inline-flex items-center gap-1.5 py-1.5 text-sm md:text-base font-semibold text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-white transition-colors"
            >
              See the full stack <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </motion.div>
        </header>

        <div className="flex flex-col gap-6 md:gap-10">
          <div className="flex flex-col gap-4">
            <VelocityText baseVelocity={-22} numCopies={3}>
              {ROW_ONE.map((item) => <SkillCard key={item.name} item={item} />)}
            </VelocityText>
          </div>

          <div className="flex flex-col gap-4">
            <VelocityText baseVelocity={22} numCopies={3}>
              {ROW_TWO.map((item) => <SkillCard key={item.name} item={item} />)}
            </VelocityText>
          </div>
        </div>
      </div>

      {/* Interactive keyboard of every skill */}
      <div className="relative z-10">
        <SkillKeyboard />
      </div>
    </section>
  );
}