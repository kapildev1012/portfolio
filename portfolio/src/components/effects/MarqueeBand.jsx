import { ALL_SKILLS } from '../../data/skills';

const TECH = ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Socket.IO', 'Python', 'OpenCV', 'WebRTC', 'Framer Motion', 'GSAP']
  .filter((n) => n === 'WebRTC' || ALL_SKILLS.some((s) => s.name === n));
const MOTTO = ['Design', 'Build', 'Ship', 'Repeat'];

function Strip({ items, sep, className, reverse, speed }) {
  // Content is doubled so translateX(-50%) loops seamlessly
  const row = [...items, ...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`band-track ${reverse ? 'reverse' : ''}`} style={{ '--band-speed': speed }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1 ? true : undefined}>
            {row.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center">
                <span className="px-4 md:px-6 whitespace-nowrap">{item}</span>
                <span className="opacity-70" aria-hidden="true">{sep}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two crossing, tilted marquee strips between the hero and About. */
export default function MarqueeBand() {
  return (
    <div className="relative z-20 -my-6 md:-my-8 py-8 md:py-10 overflow-hidden bg-[#0c1120]" aria-label="Technologies I work with">
      <div className="-rotate-2 scale-[1.04]">
        <Strip
          items={TECH}
          sep="✦"
          speed="45s"
          className="bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 py-2.5 md:py-3.5 text-white text-sm md:text-xl font-black uppercase tracking-wide shadow-[0_10px_30px_rgba(99,102,241,0.35)]"
        />
      </div>
      <div className="rotate-[1.5deg] scale-[1.04] -mt-1">
        <Strip
          items={MOTTO}
          sep="■"
          reverse
          speed="30s"
          className="bg-white py-2 md:py-3 text-[#0c1120] text-xs md:text-lg font-black uppercase tracking-[0.12em]"
        />
      </div>
    </div>
  );
}
