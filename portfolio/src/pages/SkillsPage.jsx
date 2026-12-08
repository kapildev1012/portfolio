import { motion } from 'framer-motion';
import PageShell, { SectionTitle } from '../components/PageShell';
import GithubActivity from '../components/GithubActivity';
import { usePageTitle } from '../lib/usePageTitle';

import SkillIcon from '../components/SkillIcon';
import { SKILL_GROUPS, SKILL_COUNT } from '../data/skills';

function StackItem({ item, i }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.03, duration: 0.35 }}
      className="group relative"
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-200 bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-zinc-300 group-hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
        title={item.name}
      >
        <SkillIcon item={item} theme="light" />
      </div>
      <span className="mt-1.5 block w-14 -mx-1 text-center text-[11px] leading-tight text-zinc-500">{item.name}</span>
    </motion.li>
  );
}

export default function SkillsPage() {
  usePageTitle('Skills & Stack');

  return (
    <PageShell>
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="text-[clamp(2.25rem,6vw,3.25rem)] font-semibold tracking-tight leading-[1.1]">Skills &amp; Stack</h1>
        <p className="mt-4 text-[17px] leading-relaxed text-zinc-600">
          Live coding activity pulled from GitHub, and the stack I use to build production MERN apps, dashboards and
          e-commerce for real businesses.
        </p>
      </motion.header>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10"
        aria-label="GitHub activity"
      >
        <GithubActivity />
      </motion.section>

      <section className="mt-16">
        <SectionTitle aside={<span className="mb-1 text-sm text-zinc-500">{SKILL_COUNT} technologies</span>}>Technical stack</SectionTitle>
        <div className="space-y-4">
          {SKILL_GROUPS.map((g) => (
            <div key={g.group} className="rounded-2xl border border-zinc-200 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-zinc-900">{g.group}</h3>
              <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-x-3 gap-y-4">
                {g.items.map((item, i) => <StackItem key={item.name} item={item} i={i} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
