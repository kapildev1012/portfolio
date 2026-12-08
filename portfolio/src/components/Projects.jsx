import { useEffect, useLayoutEffect, useRef, useState, memo } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { ScrambleText } from './ui/ScrambleText';
import { Highlighter } from "@/components/ui/highlighter";
import { ArrowUpRight, Github, Code2, Plus } from 'lucide-react';
import { scrollToId } from '../lib/scroll';
import { Link } from 'react-router-dom';
import { caseStudySlugFor } from '../data/caseStudies';

import project1 from '../assets/projects/project1.webp';
import project2 from '../assets/projects/project2.webp';
import project3 from '../assets/projects/Project3.webp';
import project4 from '../assets/projects/Project4.webp';
import project5 from '../assets/projects/project5.webp';
import project7 from '../assets/projects/project7.webp';
import hotspotImg from '../assets/projects/hotspot.webp';

const GITHUB_USERNAME = 'kapildev1012';

// Repos to always exclude (profile README)
const EXCLUDED_REPOS = ['kapildev1012'];

// Pinned repos shown first (in this exact order)
const PINNED_REPOS = ['wellfire.new2', 'hotspot.new'];

// Curated overrides for known repos — image, video, live URL
const REPO_OVERRIDES = {
  'wellfire.new2': {
    imageUrl: project4,
    liveUrl: 'https://wellfire-new2.vercel.app',
    description: 'A full-stack MERN e-commerce storefront with real-time inventory, cart management, and secure checkout.',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  'hotspot.new': {
    imageUrl: hotspotImg,
    liveUrl: 'https://github.com/kapildev1012/hotspot.new',
    description: 'A multi-store inventory & order management system with real-time updates and JWT-based role authentication.',
    tags: ['React', 'Node.js', 'Socket.IO'],
  },
  'react-personal-portfolio-main': {
    imageUrl: project7,
    liveUrl: 'https://kapildev.netlify.app',
    description: 'This very portfolio — built with React, GSAP, Spline 3D, Framer Motion, and Lenis smooth scroll.',
    tags: ['React', 'GSAP', 'Spline'],
  },
};

const FALLBACK_IMAGES = [project1, project2, project3, project4, project5];

function formatTitle(repoName) {
  return repoName
    .replace(/[-_.]/g, ' ')
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function repoToProject(repo, fallbackIdx) {
  const key = repo.name.toLowerCase();
  const overrides = REPO_OVERRIDES[key] || {};
  return {
    title: formatTitle(repo.name),
    description: overrides.description || repo.description || 'A project built with modern web technologies.',
    imageUrl: overrides.imageUrl || FALLBACK_IMAGES[fallbackIdx % FALLBACK_IMAGES.length],
    videoUrl: overrides.videoUrl || null,
    liveUrl: overrides.liveUrl || repo.homepage || repo.html_url,
    repoUrl: repo.html_url,
    tags: overrides.tags || [repo.language || 'Code'].filter(Boolean),
  };
}

// Plays only while visible and falls back to the poster image if the
// browser can't decode the file (e.g. .mov in Firefox).
function ProjectVideo({ src, poster, title }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play?.().catch(() => {});
      else el.pause?.();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [failed]);

  if (failed || !src) {
    return <img src={poster} alt={`${title} preview`} loading="lazy" decoding="async" className="project-media" />;
  }
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      onError={() => setFailed(true)}
      aria-label={`${title} preview video`}
      className="project-media"
    />
  );
}

const ProjectCard = memo(({ project, index }) => {
  const formattedIndex = String(index + 1).padStart(2, '0');

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (index % 3) * 0.1 }}
      className="group flex flex-col h-full bg-white"
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title}`}
        className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100 border border-zinc-200/70 shadow-sm group-hover:shadow-2xl group-hover:shadow-black/10 transition-shadow duration-700"
      >
        {project.videoUrl ? (
          <ProjectVideo src={project.videoUrl} poster={project.imageUrl} title={project.title} />
        ) : project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="project-media"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-zinc-50">
            <Github size={48} className="text-black/10" aria-hidden="true" />
          </div>
        )}

        <span className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 flex items-end justify-end p-4 md:items-center md:justify-center md:p-0">
          {/* Always visible on touch screens (no hover), revealed on hover with a mouse */}
          <span className="project-cta w-12 h-12 md:w-16 md:h-16 rounded-full bg-black text-white flex items-center justify-center shadow-xl transition-all duration-500">
            <ArrowUpRight size={22} strokeWidth={2.5} aria-hidden="true" />
          </span>
        </span>
      </a>

      <div className="flex flex-col gap-3 mt-6 md:mt-8 px-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5 flex-1 min-w-0">
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="text-black/35 text-[10px] font-black uppercase tracking-[0.3em]">{formattedIndex}</span>
              <div className="h-[1px] w-8 bg-black/10" />
              <span className="text-black/35 text-[10px] font-black uppercase tracking-[0.3em]">Project</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-black tracking-tightest group-hover:text-black/70 transition-colors duration-300 leading-tight break-words">
              {project.title}
            </h3>
          </div>
          {project.repoUrl && project.repoUrl !== '#' && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="shrink-0 p-2.5 rounded-full border border-black/10 hover:border-black/30 hover:bg-black/5 transition-all text-black/50 hover:text-black"
            >
              <Github size={18} strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="text-zinc-600 text-sm md:text-base font-medium leading-relaxed line-clamp-3 md:line-clamp-2 md:min-h-[3rem]">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-2" aria-label="Tech stack">
          {project.tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="text-[10px] font-black text-black/45 uppercase tracking-widest transition-colors group-hover:text-black/70 flex items-center gap-2"
            >
              <span className="w-1 h-1 rounded-full bg-current" aria-hidden="true" />
              {tag}
            </li>
          ))}
        </ul>

        {caseStudySlugFor(project.title) && (
          <Link
            to={`/work/${caseStudySlugFor(project.title)}`}
            className="group/cs mt-2 inline-flex w-fit items-center gap-2 py-1.5 text-sm font-bold text-black underline decoration-2 decoration-black/15 underline-offset-[6px] hover:decoration-black transition-colors"
          >
            Read case study
            <ArrowUpRight size={15} strokeWidth={2.5} className="transition-transform group-hover/cs:translate-x-0.5 group-hover/cs:-translate-y-0.5" aria-hidden="true" />
          </Link>
        )}
      </div>
    </motion.article>
  );
});
ProjectCard.displayName = 'ProjectCard';


// ---- Desktop: featured projects scroll sideways while the section is pinned ----
function useMediaQuery(query) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener?.('change', on);
    return () => mq.removeEventListener?.('change', on);
  }, [query]);
  return match;
}

function FeaturedRail({ projects }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);
  const [current, setCurrent] = useState(0);

  // how far the track has to travel = its width minus the viewport width
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, (v) => -v * distance);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);
  useMotionValueEvent(scrollYProgress, 'change', (v) =>
    setCurrent(Math.min(projects.length - 1, Math.round(v * (projects.length - 1))))
  );

  return (
    <div ref={wrapRef} className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="section-wrap mb-6 flex items-center justify-between font-mono text-xs text-black/50">
          <span className="flex items-center gap-3">
            Keep scrolling
            <span className="relative block h-[3px] w-28 overflow-hidden bg-black/10" aria-hidden="true">
              <motion.span className="absolute inset-y-0 left-0 bg-black" style={{ width: bar }} />
            </span>
          </span>
          <span className="tabular-nums text-black">
            {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-8 pl-[clamp(20px,5vw,64px)] pr-[clamp(20px,5vw,64px)] xl:pl-[max(64px,calc((100vw-1280px)/2+64px))]"
        >
          {projects.map((project, index) => (
            <div key={project.repoUrl || project.title} className="w-[min(620px,44vw)] shrink-0">
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// The 3 featured projects shown by default (hardcoded, curated)
const FEATURED = [
  {
    title: 'Wellfire Ecommerce',
    description: 'A full-stack MERN e-commerce storefront with real-time inventory, cart management, and secure checkout.',
    imageUrl: project4,
    videoUrl: null,
    liveUrl: 'https://wellfire-new2.vercel.app',
    repoUrl: 'https://github.com/kapildev1012/wellfire.new2',
    tags: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Hotspot — SmartStock',
    description: 'A multi-store inventory & order management system with real-time updates and JWT-based role authentication.',
    imageUrl: hotspotImg,
    videoUrl: null,
    liveUrl: 'https://github.com/kapildev1012/hotspot.new',
    repoUrl: 'https://github.com/kapildev1012/hotspot.new',
    tags: ['React', 'Node.js', 'Socket.IO'],
  },
  {
    title: 'Portfolio Website',
    description: 'This very portfolio — built with React, GSAP, Spline 3D, Framer Motion, and Lenis smooth scroll.',
    imageUrl: project7,
    videoUrl: 'https://res.cloudinary.com/dktapziq9/video/upload/v1764395075/1764395026924189_ij9257.mov',
    liveUrl: 'https://kapildev.netlify.app',
    repoUrl: 'https://github.com/kapildev1012/React-Personal-Portfolio-main',
    tags: ['React', 'GSAP', 'Spline'],
  },
];

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const [extraProjects, setExtraProjects] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
          { signal: controller.signal }
        );
        if (!res.ok) return;
        const data = await res.json();

        // Exclude forks, profile readme, and any repos already in FEATURED
        const featuredKeys = ['wellfire.new2', 'hotspot.new', 'react-personal-portfolio-main'];
        const filtered = data.filter(
          (r) =>
            !r.fork &&
            !EXCLUDED_REPOS.includes(r.name.toLowerCase()) &&
            !featuredKeys.includes(r.name.toLowerCase())
        );

        setExtraProjects(filtered.map((repo, idx) => repoToProject(repo, idx)));
      } catch (err) {
        if (err.name !== 'AbortError' && import.meta.env.DEV) console.warn('GitHub API error:', err);
      }
    };
    fetchRepos();
    return () => controller.abort();
  }, []);

  const allProjects = [...FEATURED, ...extraProjects];
  const displayedProjects = showAll ? allProjects : FEATURED;
  // Pinned sideways rail on laptops/desktops; phones and reduced motion keep the grid
  const railEnabled = useMediaQuery('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');

  return (
    <section
      id="projects"
      className="relative w-full flex flex-col items-center bg-white overflow-x-clip py-20 md:py-32"
    >
      <div className="relative z-10 w-full section-wrap">
        {/* Header */}
        <div className="flex flex-col mb-12 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6 md:mb-10"
          >
            <div className="w-8 md:w-12 h-[1px] bg-black/10" />
            <span className="text-black/45 text-[10px] md:text-xs font-black uppercase tracking-[0.4em] md:tracking-[0.5em]">
              Selected_Works
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.75rem,11vw,8rem)] font-black text-black tracking-tightest leading-[0.9] md:leading-[0.85] uppercase"
          >
            <ScrambleText text="Curated" duration={1} /><br />
            <Highlighter action="underline" color="#e4e4ea" strokeWidth={12}>
              <ScrambleText text="Projects" duration={1.5} delay={0.2} />
            </Highlighter>
          </motion.h2>
        </div>

        {/* Grid (phones/tablets: everything; desktop: only the archive below the rail) */}
        {!railEnabled && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-14 md:gap-y-20">
            {displayedProjects.map((project, index) => (
              <ProjectCard key={project.repoUrl || project.title} project={project} index={index} />
            ))}
          </div>
        )}
      </div>

      {railEnabled && (
        <div className="w-full">
          <FeaturedRail projects={FEATURED} />
          {showAll && extraProjects.length > 0 && (
            <div className="section-wrap mt-20 grid grid-cols-3 gap-x-8 gap-y-20">
              {extraProjects.map((project, index) => (
                <ProjectCard key={project.repoUrl || project.title} project={project} index={FEATURED.length + index} />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="relative z-10 w-full section-wrap">

        {/* Show More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 flex flex-col items-center"
        >
          {extraProjects.length > 0 && (
            <button
              type="button"
              aria-expanded={showAll}
              onClick={() => {
                if (showAll) scrollToId('projects');
                setShowAll(!showAll);
              }}
              className="group flex flex-col items-center gap-6 md:gap-8"
            >
              <div aria-hidden="true" className="w-[1px] h-16 md:h-24 bg-gradient-to-b from-transparent via-black/10 to-transparent" />
              <span className="text-black/55 group-hover:text-black font-black text-[10px] tracking-[0.35em] md:tracking-[0.5em] uppercase transition-all duration-500">
                {showAll ? 'Collapse Gallery' : `Explore full archive (${extraProjects.length})`}
              </span>
              <div className="p-5 md:p-6 rounded-full border border-black/10 group-hover:border-black/20 group-hover:bg-black/5 transition-all duration-700">
                <Plus size={24} aria-hidden="true" className={`text-black/40 group-hover:text-black transition-all transform duration-700 ${showAll ? 'rotate-45' : 'group-hover:rotate-90'}`} />
              </div>
            </button>
          )}

          <div aria-hidden="true" className="mt-20 md:mt-32 flex items-center justify-center gap-3 md:gap-10 text-black/[0.05] select-none w-full overflow-hidden">
            <Code2 className="hidden sm:block shrink-0 w-4 h-4 md:w-6 md:h-6" />
            <span className="text-[clamp(1.1rem,5.2vw,5rem)] font-black uppercase tracking-tightest whitespace-nowrap leading-none">Technical_Excellence</span>
            <Code2 className="hidden sm:block shrink-0 w-4 h-4 md:w-6 md:h-6" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
