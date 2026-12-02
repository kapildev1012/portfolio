import { motion } from 'framer-motion';
import PageShell, { SectionTitle } from '../components/PageShell';
import GithubActivity from '../components/GithubActivity';
import { usePageTitle } from '../lib/usePageTitle';

import reactLogo from '../assets/logos/react.png';
import nextLogo from '../assets/logos/Next.png';
import jsLogo from '../assets/logos/JS.png';
import tsLogo from '../assets/logos/TS.png';
import nodeLogo from '../assets/logos/node.png';
import gitLogo from '../assets/logos/Git.png';
import cssLogo from '../assets/logos/css.png';
import figmaLogo from '../assets/logos/figma.png';
import htmlLogo from '../assets/logos/html.png';
import mongoLogo from '../assets/logos/mongo.png';
import postmanLogo from '../assets/logos/postman.png';
import dockerLogo from '../assets/logos/docker.png';

const TailwindMark = () => (
  <svg viewBox="0 0 54 33" className="h-full w-full" aria-hidden="true">
    <path fill="#38bdf8" fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z" />
  </svg>
);

// `logo` is an image; `mark` is a short monogram for tools without a logo file
const STACK = [
  {
    group: 'Languages & Core',
    items: [
      { name: 'JavaScript', logo: jsLogo },
      { name: 'TypeScript', logo: tsLogo },
      { name: 'Python', mark: 'Py', color: '#3572A5' },
      { name: 'PHP', mark: 'php', color: '#4f5d95' },
      { name: 'DSA', mark: '{ }', color: '#10b981' },
    ],
  },
  {
    group: 'Frontend & UI',
    items: [
      { name: 'React', logo: reactLogo },
      { name: 'Next.js', logo: nextLogo },
      { name: 'Tailwind CSS', svg: TailwindMark },
      { name: 'Redux', mark: 'Rx', color: '#764abc' },
      { name: 'Framer Motion', mark: 'FM', color: '#e11d74' },
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'Bootstrap', mark: 'B', color: '#7952b3' },
    ],
  },
  {
    group: 'Backend & Databases',
    items: [
      { name: 'Node.js', logo: nodeLogo },
      { name: 'Express.js', mark: 'ex', color: '#18181b' },
      { name: 'REST APIs', mark: 'API', color: '#6366f1' },
      { name: 'Socket.IO', mark: 'IO', color: '#18181b' },
      { name: 'MongoDB', logo: mongoLogo },
      { name: 'MySQL', mark: 'My', color: '#00758f' },
      { name: 'PostgreSQL', mark: 'PG', color: '#336791' },
      { name: 'Django', mark: 'dj', color: '#0c4b33' },
    ],
  },
  {
    group: 'Data & AI',
    items: [
      { name: 'NumPy', mark: 'np', color: '#4dabcf' },
      { name: 'Pandas', mark: 'pd', color: '#150458' },
      { name: 'OpenCV', mark: 'CV', color: '#5c3ee8' },
    ],
  },
  {
    group: 'Tools & Platforms',
    items: [
      { name: 'Git', logo: gitLogo },
      { name: 'Docker', logo: dockerLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

function StackItem({ item, i }) {
  const Svg = item.svg;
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
        {item.logo ? (
          <img src={item.logo} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
        ) : Svg ? (
          <Svg />
        ) : (
          <span className="text-[13px] font-bold tracking-tight" style={{ color: item.color }}>{item.mark}</span>
        )}
      </div>
      <span className="mt-1.5 block w-12 text-center text-[10px] leading-tight text-zinc-500">{item.name}</span>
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
        <SectionTitle>Technical stack</SectionTitle>
        <div className="space-y-4">
          {STACK.map((g) => (
            <div key={g.group} className="rounded-2xl border border-zinc-200 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-zinc-900">{g.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-4">
                {g.items.map((item, i) => <StackItem key={item.name} item={item} i={i} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
