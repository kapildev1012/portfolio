import { useEffect, useState, useRef, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';
import { setLenis, getLenis, prefersReducedMotion, hasFinePointer, scrollToId } from './lib/scroll';

// Critical above-the-fold components loaded eagerly
import Hero from './components/hero';
import Navbar from './components/Navbar';

// Lazy load everything below the fold
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const SocialMagnet = lazy(() => import('./components/SocialMagnet'));
const ContactForm = lazy(() => import('./components/ContactForm'));
const Footer = lazy(() => import('./components/Footer'));
const MoreToExplore = lazy(() => import('./components/MoreToExplore'));
const MarqueeBand = lazy(() => import('./components/effects/MarqueeBand'));
const Highlights = lazy(() => import('./components/Highlights'));
const Experience = lazy(() => import('./components/Experience'));
const AskKapil = lazy(() => import('./components/effects/AskKapil'));
// Extra pages (each its own chunk; the home page doesn't download them)
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SkillsPage = lazy(() => import('./pages/SkillsPage'));
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const SmoothCursor = lazy(() =>
  import('./components/ui/smooth-cursor').then(m => ({ default: m.SmoothCursor }))
);

import './App.css';

gsap.registerPlugin(ScrollTrigger);

// Minimal loading fallback — keeps layout stable while a chunk downloads
const SectionFallback = () => <div style={{ minHeight: '50vh' }} aria-hidden="true" />;

// Lazy section wrapped so a single failing chunk can't take down the page
const Section = ({ children }) => (
  <ErrorBoundary>
    <Suspense fallback={<SectionFallback />}>{children}</Suspense>
  </ErrorBoundary>
);

const LOADER_MS = prefersReducedMotion() ? 300 : 1400;

function useFinePointer() {
  const [fine, setFine] = useState(hasFinePointer);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onChange = () => setFine(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);
  return fine;
}

// Scroll to top on page change, or to a section when the URL has a #hash
// (e.g. clicking "Contact" from the About page goes to /#contact).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      let tries = 0;
      // sections are lazy-loaded, so wait until the target exists
      // Arriving from another page: jump straight there once the home
      // sections have mounted, then let scrollToId fine-tune the position.
      const t = setInterval(() => {
        const ready = ['about', 'skills', 'education', 'projects', id].every((s) => document.getElementById(s));
        if (ready || ++tries > 50) {
          clearInterval(t);
          scrollToId(id, { immediate: true });
        }
      }, 100);
      return () => clearInterval(t);
    }
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function HomePage({ loading }) {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero ready={!loading} />
        <Section><MarqueeBand /></Section>
        <Section><About /></Section>
        <Section><Highlights /></Section>
        <Section><Skills /></Section>
        <Section><Experience /></Section>
        <Section><Education /></Section>
        <Section><Projects /></Section>
        <Section><MoreToExplore /></Section>
        <Section><ContactForm /></Section>
      </main>
      <Section><Footer /></Section>
    </>
  );
}

const PageFallback = () => <div className="min-h-screen bg-white" aria-hidden="true" />;

function App() {
  const finePointer = useFinePointer();
  const [loading, setLoading] = useState(true);
  const scrollBarRef = useRef(null);

  // Loader + body class used by CSS to hide the native cursor only when
  // the custom cursor is actually mounted.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), LOADER_MS);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('has-custom-cursor', finePointer);
  }, [finePointer]);

  // Smooth scrolling + scroll progress bar
  useEffect(() => {
    const progressBar = scrollBarRef.current;
    const reduced = prefersReducedMotion();

    let lenis = null;
    let tick = null;
    if (!reduced) {
      lenis = new Lenis({
        // higher lerp = less "floaty" delay between wheel input and movement
        lerp: 0.16,
        smoothWheel: true,
        wheelMultiplier: 1,
        // Native touch scrolling feels best on phones; Lenis only smooths wheel.
        syncTouch: false,
      });
      setLenis(lenis);
      lenis.on('scroll', ScrollTrigger.update);
      // Keep a reference so the exact same function can be removed on cleanup
      // (the old code removed `lenis.raf`, which was never added → leaked tickers).
      tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) lenis.destroy();
      setLenis(null);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>

      {/* Cinematic Loading Screen */}
      <LoadingScreen loading={loading} />

      {/* Scroll Progress Bar — ref-driven, no React re-renders */}
      <div ref={scrollBarRef} className="scroll-progress" aria-hidden="true" />

      {finePointer && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <SmoothCursor />
          </Suspense>
        </ErrorBoundary>
      )}

      <ScrollManager />
      <ErrorBoundary>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage loading={loading} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary>
        <Suspense fallback={null}>
          <SocialMagnet />
        </Suspense>
      </ErrorBoundary>
      {!loading && (
        <ErrorBoundary>
          <Suspense fallback={null}>
            <AskKapil />
          </Suspense>
        </ErrorBoundary>
      )}
    </>
  );
}

export default App;
