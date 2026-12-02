import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import kapilPortrait from '../assets/kapil_portrait.webp';

const Footer = lazy(() => import('./Footer'));

const LINKS = [
  { to: '/#projects', label: 'Work' },
  { to: '/skills', label: 'Skills' },
  { to: '/about', label: 'About' },
  { to: '/#contact', label: 'Contact' },
];

function PageNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex max-w-3xl items-center justify-between gap-3 rounded-full border px-2 py-1.5 sm:px-2.5 transition-all duration-300 ${
          scrolled
            ? 'border-zinc-200 bg-white/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
            : 'border-zinc-200/70 bg-white/70'
        }`}
        style={{ backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}
      >
        <Link to="/" className="flex items-center gap-2.5 rounded-full pr-2" aria-label="Kapil Dev — home">
          <img
            src={kapilPortrait}
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-zinc-200"
          />
          <span className="hidden sm:block text-sm font-semibold text-zinc-900">Kapil Dev</span>
        </Link>
        <div className="flex items-center gap-0.5 sm:gap-1">
          {LINKS.map((l) =>
            l.to.startsWith('/#') ? (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-full px-2.5 sm:px-3.5 py-2 text-[13px] sm:text-sm font-medium text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
              >
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-2.5 sm:px-3.5 py-2 text-[13px] sm:text-sm font-medium transition-colors ${
                    isActive ? 'text-zinc-900 bg-zinc-100' : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                  }`
                }
              >
                {l.label}
              </NavLink>
            )
          )}
        </div>
      </nav>
    </header>
  );
}

/** Light, editorial layout used by the About, Skills and case-study pages. */
export default function PageShell({ children }) {
  return (
    <div className="relative min-h-screen bg-white text-zinc-900">
      {/* soft colour wash at the top, like a sunrise behind the nav */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_80%_at_20%_0%,rgba(165,180,252,0.35),transparent),radial-gradient(ellipse_50%_70%_at_85%_0%,rgba(240,171,252,0.25),transparent)]"
      />
      <PageNav />
      <motion.main
        id="main"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto w-full max-w-3xl px-5 sm:px-6 pt-28 sm:pt-32 pb-24"
      >
        {children}
      </motion.main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

/** Small section heading used across the pages. */
export function SectionTitle({ children, aside }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-zinc-400">{children}</h2>
      {aside}
    </div>
  );
}
