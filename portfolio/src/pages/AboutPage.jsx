import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, Microscope, Trophy } from 'lucide-react';
import PageShell, { SectionTitle } from '../components/PageShell';
import kapilPortrait from '../assets/kapil_portrait.webp';
import { usePageTitle } from '../lib/usePageTitle';

const RESUME_URL = 'https://drive.google.com/file/d/1RcR8AhLy9C1x4r4t_iYanBT3v9iCfzEx/view';

// Reverse-chronological — newest first
const TIMELINE = [
  {
    icon: Briefcase,
    period: 'Jan 2023 – Present',
    title: 'Founder & Lead Developer',
    org: 'Zippin Full-Stack Solutions',
    current: true,
    points: [
      'Built multi-store inventory systems for food chains and cafés (Hotspot, Wellfire) with store-wise dashboards, revenue analytics and order management.',
      'Designed a gym management platform with automated renewals, membership analytics and expiry countdowns.',
      'Created a full e-commerce marketplace with an Amazon-style UI, product variations, reviews, category filters and dynamic carts.',
    ],
  },
  {
    icon: Briefcase,
    period: '2023 – 2024',
    title: 'Event Organiser & Host',
    org: 'HPTU Tech Fest, Himachal Pradesh Technical University',
    points: [
      'Hosted the university tech fest: technical events, hackathons and workshops for 500+ students across departments.',
      'Ran scheduling, speakers, registrations and on-ground logistics, and mentored juniors on projects and AI/ML demos.',
    ],
  },
  {
    icon: GraduationCap,
    period: '2023 – 2027',
    title: 'B.Tech, Computer Science & Engineering',
    org: 'Himachal Pradesh Technical University (HPTU)',
    current: true,
    points: ['Focus areas: data structures & algorithms, DBMS and AI/ML fundamentals, alongside client work at Zippin.'],
  },
  {
    icon: GraduationCap,
    period: '2021',
    title: 'Senior Secondary (Class XII), Science — Non-Medical',
    org: 'Him Academy Public School, Vikasnagar',
  },
  {
    icon: GraduationCap,
    period: '2019',
    title: 'Secondary (Class X)',
    org: 'Him Academy Public School, Vikasnagar',
  },
];

const RESEARCH = [
  { title: 'AI Attendance System', text: 'Facial recognition for secure student attendance logging.' },
  { title: 'Face Recognition Surveillance', text: 'Camera-based, real-time recognition for security tracking.' },
  { title: 'Virtual Class Platform', text: 'Multi-user WebRTC video, live document sharing and chat for remote classes.' },
];

const LEADERSHIP = [
  'Hosted and organised the HPTU Tech Fest for 500+ participants.',
  'Selected as group leader for multiple engineering project teams (DSA groups and AI/ML initiatives).',
  'Organized the Engineering Day Hackathon competition.',
  'Recognized for entrepreneurial projects pitched to businesses — Wellfire Restaurant and Café Hotspot.',
];

const reveal = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] } }),
};

export default function AboutPage() {
  usePageTitle('About');

  return (
    <PageShell>
      <motion.header initial="hidden" animate="show" variants={reveal}>
        <h1 className="text-[clamp(2.25rem,6vw,3.25rem)] font-semibold tracking-tight leading-[1.1]">About Kapil Dev</h1>
      </motion.header>

      <motion.section initial="hidden" animate="show" variants={reveal} custom={1} className="mt-8 space-y-5 text-[17px] leading-relaxed text-zinc-700">
        <p className="text-xl font-medium text-zinc-900">So… Kapil, who?</p>
        <p>
          I'm from <strong className="font-semibold text-zinc-900">Himachal Pradesh</strong>, where I'm studying Computer
          Science &amp; Engineering at <strong className="font-semibold text-zinc-900">HPTU</strong>. In January 2023 I started{' '}
          <strong className="font-semibold text-zinc-900">Zippin Full-Stack Solutions</strong> to build software for real
          businesses around me, from cafés and restaurants to gyms.
        </p>
      </motion.section>

      <motion.figure
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="my-10 flex items-center gap-5 rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 sm:p-5"
      >
        <img src={kapilPortrait} alt="Kapil Dev" width="96" height="96" className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover" />
        <figcaption className="text-[15px] leading-relaxed text-zinc-600">
          <span className="block font-semibold text-zinc-900">Kapil Dev</span>
          Full-Stack Engineer (MERN) · Founder, Zippin Full-Stack Solutions · Himachal Pradesh, India
        </figcaption>
      </motion.figure>

      <motion.section initial="hidden" whileInView="show" viewport={{ once: true }} variants={reveal} className="space-y-5 text-[17px] leading-relaxed text-zinc-700">
        <p>
          I like turning messy business needs into software people actually use every day. Most of my work is{' '}
          <strong className="font-semibold text-zinc-900">full-stack MERN</strong>: inventory and order systems, dashboards
          and e-commerce, built end to end from the database to the interface.
        </p>
        <p>
          Outside client work I explore <strong className="font-semibold text-zinc-900">AI for real-world problems</strong>{' '}
          (facial-recognition attendance and surveillance), tech startups and UI/UX design. I care about software that is
          fast, reliable and easy to use, and this site is where I experiment with that.
        </p>
      </motion.section>

      {/* Timeline */}
      <section className="mt-16">
        <SectionTitle>Experience &amp; Education</SectionTitle>
        <ol className="relative border-l border-zinc-200 ml-3">
          {TIMELINE.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li
                key={item.title + item.period}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                variants={reveal}
                custom={i}
                className="relative pl-8 pb-10 last:pb-0"
              >
                <span className="absolute -left-[13px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500">
                  <Icon size={12} aria-hidden="true" />
                </span>
                <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  {item.period}
                  {item.current && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] tracking-wider text-emerald-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" /> Now
                    </span>
                  )}
                </p>
                <h3 className="mt-1.5 text-lg font-semibold text-zinc-900">{item.title}</h3>
                <p className="text-[15px] text-zinc-500">{item.org}</p>
                {item.points && (
                  <ul className="mt-3 space-y-2">
                    {item.points.map((pt) => (
                      <li key={pt} className="relative pl-4 text-[15px] leading-relaxed text-zinc-600 before:absolute before:left-0 before:top-[0.7em] before:h-1 before:w-1 before:rounded-full before:bg-zinc-300">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.li>
            );
          })}
        </ol>
      </section>

      {/* Research */}
      <section className="mt-16">
        <SectionTitle aside={<Microscope size={20} className="text-zinc-300 mb-1.5" aria-hidden="true" />}>Research &amp; side builds</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-3">
          {RESEARCH.map((r, i) => (
            <motion.div
              key={r.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={reveal}
              custom={i}
              className="rounded-2xl border border-zinc-200 p-5 hover:border-zinc-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all"
            >
              <h3 className="font-semibold text-zinc-900">{r.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-zinc-500">{r.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership */}
      <section className="mt-16">
        <SectionTitle aside={<Trophy size={20} className="text-zinc-300 mb-1.5" aria-hidden="true" />}>Leadership</SectionTitle>
        <ul className="space-y-3">
          {LEADERSHIP.map((l) => (
            <li key={l} className="rounded-xl bg-zinc-50 px-4 py-3 text-[15px] leading-relaxed text-zinc-700">{l}</li>
          ))}
        </ul>
        <p className="mt-6 text-[15px] text-zinc-500">
          Languages: English, Hindi · Interests: tech startups, UI/UX design, AI for real-world applications
        </p>
      </section>

      {/* CTA */}
      <section className="mt-16 rounded-3xl bg-zinc-900 p-7 sm:p-10 text-white">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Have a project or a role in mind?</h2>
        <p className="mt-3 text-white/65 text-[16px] leading-relaxed max-w-lg">
          I'm open to full-stack roles, freelance builds and collaborations.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-900 hover:bg-zinc-200 transition-colors">
            Get in touch <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:border-white/50 transition-colors">
            View resume
          </a>
        </div>
      </section>
    </PageShell>
  );
}
