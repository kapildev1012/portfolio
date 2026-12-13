import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Download, ChevronDown } from 'lucide-react';
import RotatingText from './RotatingText';
import { ScrambleText } from './ui/ScrambleText';
import ErrorBoundary from './ErrorBoundary';
import { hasFinePointer, scrollToId } from '../lib/scroll';
import HeroHud from './effects/HeroHud';

// The Spline runtime is ~2 MB — load it in its own chunk so text/CTA paint first.
const Spline = lazy(() => import('@splinetool/react-spline'));

const SCENE_URL = 'https://prod.spline.design/9xuF1oRA5poA131s/scene.splinecode';
const RESUME_URL = 'https://drive.google.com/file/d/1RcR8AhLy9C1x4r4t_iYanBT3v9iCfzEx/view';
const roles = ['Full-Stack Developer', 'MERN Stack Engineer', 'UI/UX Designer', 'Entrepreneur'];

// Shown while the 3D scene downloads, and permanently if it fails to load.
function HeroBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#1e1b4b_0%,#0c1120_60%)]" />
      <div className="absolute left-1/2 top-[30%] h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/4 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22)_0%,transparent_65%)]" />
      <div className="absolute right-[5%] bottom-[5%] h-[55vmin] w-[55vmin] rounded-full bg-[radial-gradient(circle,rgba(217,70,239,0.12)_0%,transparent_65%)]" />
    </div>
  );
}

// Phones report 2–3× pixel density, which makes the GPU shade up to 9× the
// pixels, so cap the 3D resolution (the robot still looks sharp).
//
// The Spline runtime only reallocates its buffers when the *size* changes, so
// changing the pixel ratio alone leaves it drawing into a smaller corner of
// the canvas — the robot ended up in a box at the bottom-left of the hero on
// every high-density screen. Forcing a resize after the change fixes that, and
// the check below puts everything back if the result is not edge to edge.
// Resolves once the runtime has measured the canvas (or after ~2 s).
function capPixelRatio(app, cap, done) {
  const canvas = app?.canvas;
  const measured = () =>
    canvas && canvas.clientWidth > 0 &&
    (app._viewportWidth == null || Math.abs(app._viewportWidth - canvas.clientWidth) < 2);

  let tries = 0;
  const attempt = () => {
    if (!measured() && tries++ < 20) { setTimeout(attempt, 100); return; }
    if (measured()) apply();
    done();
  };

  const apply = () => {
    const dpr = window.devicePixelRatio || 1;
    const target = Math.min(dpr, cap);
    const renderer = app._renderer;
    if (target >= dpr || typeof renderer?.setPixelRatio !== 'function' || typeof app._resize !== 'function') return;
    const restore = () => { renderer.setPixelRatio(dpr); app._resize(true); };
    try {
      renderer.setPixelRatio(target);
      app._resize(true);
      if (Math.abs(canvas.width - canvas.clientWidth * target) > 2) restore();
      app.requestRender?.();
    } catch {
      try { restore(); } catch { /* internal API changed — keep Spline's default */ }
    }
  };

  // The canvas is display:none until React re-renders after onLoad.
  requestAnimationFrame(() => requestAnimationFrame(attempt));
}

export default function Hero({ ready = true }) {
  const [sceneLoaded, setSceneLoaded] = useState(false);
  const sectionRef = useRef(null);
  const appRef = useRef(null);

  // The robot tracks the mouse and redraws every frame — even after you've
  // scrolled past it. Pause the WebGL renderer whenever the hero is off
  // screen or the tab is hidden; this is the single biggest source of lag.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      const app = appRef.current;
      if (!app) return;
      const shouldRun = visible && !document.hidden;
      try {
        if (shouldRun && app.isStopped) app.play();
        else if (!shouldRun && !app.isStopped) app.stop();
      } catch { /* runtime not ready */ }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { threshold: 0.02 });
    io.observe(el);
    document.addEventListener('visibilitychange', sync);
    sectionRef.current.__syncSpline = sync;
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const handleLoad = (app) => {
    appRef.current = app;
    capPixelRatio(app, interactive ? 1.5 : 1.25, () => {
      setSceneLoaded(true);
      sectionRef.current?.__syncSpline?.();
    });
  };
  // On phones/tablets the canvas would swallow touch-drag, trapping users in
  // the hero. Let touches pass through so the page scrolls normally.
  const interactive = hasFinePointer();

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full h-[100svh] min-h-[400px] [@media(min-height:600px)]:min-h-[560px] overflow-hidden bg-[#0c1120]"
    >
      <HeroBackdrop />

      {/* Spline 3D scene */}
      <div
        className={`hero-spline absolute inset-0 z-10 transition-opacity duration-1000 ${sceneLoaded ? 'opacity-100' : 'opacity-0'}`}
        style={{ pointerEvents: interactive ? 'auto' : 'none' }}
        aria-hidden="true"
      >
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Spline scene={SCENE_URL} onLoad={handleLoad} renderOnDemand />
          </Suspense>
        </ErrorBoundary>
      </div>

      {/* Overlays: top/bottom fade + soft vignette behind the text for legibility */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-b from-[#0c1120]/50 via-transparent to-[#0c1120]" />
      <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(ellipse_55%_40%_at_50%_50%,rgba(12,17,32,0.55)_0%,transparent_100%)]" />

      {/* Content */}
      <div className="relative z-30 flex items-center justify-center w-full h-full text-center pointer-events-none px-5 sm:px-6 pt-16 md:pt-0 [@media(max-height:560px)]:pt-14">
        <div className="pointer-events-auto w-full max-w-4xl">
          <h1 className="flex flex-col items-center gap-1 text-white" style={{ textShadow: '0 4px 24px rgba(0,0,0,0.6)' }}>
            <span className="text-lg sm:text-2xl md:text-3xl font-light tracking-wide text-white/80">
              {ready ? <ScrambleText text="Hi, I'm" duration={0.8} delay={0.1} /> : <span className="opacity-0">Hi, I'm</span>}
            </span>
            <span
              className="text-[clamp(3rem,min(13vw,21svh),9rem)] font-bold tracking-tight gradient-text"
              style={{ WebkitTextFillColor: 'transparent', lineHeight: 1.05 }}
            >
              {ready ? <ScrambleText text="Kapil Dev" duration={1.5} delay={0.3} /> : <span className="opacity-0">Kapil Dev</span>}
            </span>
          </h1>

          {/* Rotating role */}
          <div className="flex justify-center mt-3 sm:mt-4 min-h-[1.75rem] md:min-h-[2rem]">
            <RotatingText
              texts={roles}
              mainClassName="text-base sm:text-lg md:text-xl text-white/80 font-medium"
              splitLevelClassName="overflow-hidden pb-0.5"
              staggerDuration={0.03}
              staggerFrom="last"
            />
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 min-[420px]:grid-cols-3 gap-3 sm:flex sm:flex-row sm:justify-center mt-6 md:mt-8 w-full max-w-md sm:max-w-none mx-auto">
            <a
              href="https://github.com/kapildev1012"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium btn-primary justify-center"
            >
              <Github size={18} aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/kapil-dev-2a48103a7/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium btn-outline justify-center"
            >
              <Linkedin size={18} aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-premium btn-outline justify-center"
            >
              <Download size={18} aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
      </div>

      <HeroHud />

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollToId('about')}
        className="hero-scroll-cue absolute left-1/2 -translate-x-1/2 bottom-24 md:bottom-28 z-30 hidden sm:flex [@media(max-height:560px)]:hidden flex-col items-center gap-1 text-white/50 hover:text-white transition-colors"
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={18} className="animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}
