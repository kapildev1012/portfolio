import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Trophy, Users, Rocket } from 'lucide-react';
import { useTypewriter } from '../hooks/effects';

// From Kapil's resume (newest first). SAVE numbers count up like game saves.
const ROLES = [
  {
    save: 'SAVE_03',
    period: 'Jan 2023 – Present',
    meta: 'Founder · Remote / Himachal Pradesh',
    now: true,
    title: 'Founder & Lead Developer',
    org: 'Zippin Full-Stack Solutions',
    intro: 'I run a small studio that builds software for local businesses, from the first conversation to the live deployment.',
    points: [
      'Built and deployed a multi-store inventory system for two live food-chain clients (Hotspot, Wellfire): store dashboards, revenue analytics and order management.',
      'Launched a gym management platform with Basic, Premium and Elite tiers, automated renewals, expiry countdowns and a revenue-vs-members dashboard.',
      'Built an Amazon-style marketplace with product variations, reviews with photos, category filters, a dynamic cart and full checkout.',
      'Handle every stage myself: requirements, UI/UX, development, testing and deployment.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Socket.IO', 'Redux', 'Chart.js'],
  },
  {
    save: 'SAVE_02',
    period: '2023 – 2024',
    meta: 'Event · HPTU campus',
    title: 'Event Organiser & Host',
    org: 'HPTU Tech Fest',
    intro: 'Hosted the university tech fest and ran it end to end.',
    points: [
      'Coordinated technical events, hackathons and workshops for 500+ students across engineering departments.',
      'Managed scheduling, speakers, registrations and on-ground logistics.',
      'Mentored juniors on project presentations, coding competitions and AI/ML demos.',
    ],
    stack: ['Leadership', 'Event management', 'Mentoring'],
  },
  {
    save: 'SAVE_01',
    period: '2023 – Present',
    meta: 'B.Tech CSE · HPTU',
    title: 'Group Leader, Engineering Projects',
    org: 'Himachal Pradesh Technical University',
    intro: 'Lead project teams in DSA and AI/ML alongside my degree.',
    points: [
      'Led an AI attendance system using facial recognition (Python, OpenCV) that replaces manual roll-call.',
      'Built a face-recognition surveillance tool that flags unknown faces from a live camera feed.',
      'Built a virtual classroom with multi-user WebRTC video, live document sharing and chat.',
    ],
    stack: ['Python', 'OpenCV', 'Flask', 'WebRTC', 'Socket.IO'],
  },
];

const ACHIEVEMENTS = [
  { icon: Rocket, year: '2023', tag: 'Founder', title: 'Started Zippin Full-Stack Solutions', text: 'Delivered 5+ production apps for clients in food, fitness and e-commerce.' },
  { icon: Users, year: '2023–24', tag: 'Host', title: 'Hosted HPTU Tech Fest', text: '500+ participants across technical events, hackathons and workshops.' },
  { icon: Trophy, year: 'HPTU', tag: 'Leader', title: 'Group Leader, DSA & AI/ML teams', text: 'Selected to lead multiple project teams and deliver on time.' },
];

function TypedHeading({ text, className }) {
  const [ref, typed] = useTypewriter(text, { speed: 60 });
  // keep the caret glued to the last word so it never wraps onto a line alone
  const cut = typed.lastIndexOf(' ') + 1;
  return (
    <h2 ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">
        {typed.slice(0, cut)}
        <span className="whitespace-nowrap">
          {typed.slice(cut) || '\u00a0'}
          <span className="type-caret h-[0.85em] align-[-0.08em]" />
        </span>
      </span>
    </h2>
  );
}

function SaveCard({ role }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-7 sm:pl-10 md:pl-14"
    >
      {/* pixel node on the timeline */}
      <span
        className={`absolute left-[7px] sm:left-[11px] md:left-[19px] top-7 h-3 w-3 -translate-x-1/2 ${role.now ? 'bg-emerald-400 shadow-[0_0_12px_#34d399]' : 'bg-indigo-400'}`}
        aria-hidden="true"
      />
      <div className="rounded-2xl border border-white/10 bg-[#0f1629] p-4 sm:p-5 md:p-7 shadow-[5px_5px_0_rgba(129,140,248,0.35)]">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-white/60">
          <span className="rounded bg-indigo-500 px-2 py-0.5 font-bold text-white">{role.save}</span>
          <span>{role.period}</span>
          {role.now && (
            <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
              <span className="h-1.5 w-1.5 bg-emerald-400 animate-pulse" aria-hidden="true" /> NOW
            </span>
          )}
        </div>
        <p className="mt-2 font-mono text-[11px] text-white/60">{role.meta}</p>
        <h3 className="mt-4 text-xl md:text-2xl font-black tracking-tight text-white">{role.title}</h3>
        <p className="text-indigo-300 font-semibold">{role.org}</p>
        <p className="mt-4 text-white/75 leading-relaxed">{role.intro}</p>
        <ul className="mt-4 space-y-2.5">
          {role.points.map((p) => (
            <li key={p} className="relative pl-4 sm:pl-5 text-[15px] leading-relaxed text-white/65">
              <span className="absolute left-0 top-[0.6em] h-1.5 w-1.5 bg-indigo-400" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Skills used">
          {role.stack.map((s) => (
            <li key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-white/70">{s}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export default function Experience() {
  const listRef = useRef(null);
  // timeline line fills as you scroll through the roles
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.7', 'end 0.6'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="relative w-full bg-[#0c1120] py-20 md:py-28 overflow-hidden">
      <div className="section-wrap">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 self-start">
            <p className="font-mono text-xs text-indigo-300">Experience</p>
            <TypedHeading
              text="Where I've worked"
              className="mt-3 text-[clamp(2.4rem,7vw,4.5rem)] font-black leading-[1] tracking-tight text-white min-h-[1.1em]"
            />
            <p className="mt-5 max-w-md text-white/60 leading-relaxed">
              I've mostly worked as the only developer on a project, so I've owned the whole cycle: understanding what a
              business needs, designing it, building it and keeping it running.
            </p>
          </div>

          <div ref={listRef} className="relative space-y-8 md:space-y-10">
            {/* track + scroll-linked fill */}
            <div className="absolute left-[7px] sm:left-[11px] md:left-[19px] top-0 bottom-0 w-[3px] -translate-x-1/2 bg-white/[0.06]" aria-hidden="true" />
            <motion.div
              className="absolute left-[7px] sm:left-[11px] md:left-[19px] top-0 bottom-0 w-[3px] -translate-x-1/2 origin-top bg-gradient-to-b from-emerald-400 via-indigo-400 to-fuchsia-400"
              style={{ scaleY: fill }}
              aria-hidden="true"
            />
            {ROLES.map((r) => <SaveCard key={r.save} role={r} />)}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-20 md:mt-28">
          <div className="flex items-end justify-between gap-4">
            <h3 className="text-2xl md:text-3xl font-black tracking-tight text-white">Achievements</h3>
            <span className="font-mono text-xs text-emerald-400">{String(ACHIEVEMENTS.length).padStart(2, '0')} unlocked</span>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {ACHIEVEMENTS.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: i * 0.1 }}
                  className="group rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-5 md:p-6"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="font-mono text-[11px]">
                      <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 font-bold text-emerald-300">{a.year}</span>
                      <span className="ml-2 text-white/50">{a.tag}</span>
                    </div>
                  </div>
                  <p className="mt-4 font-bold text-white">{a.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{a.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
