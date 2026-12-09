import { useLiveClock } from '../../hooks/effects';

// Shimla, Himachal Pradesh
const COORDS = '31.10°N · 77.17°E';

/** Rotating circular text badge (SVG textPath + CSS spin). */
function SpinBadge() {
  const text = 'FULL-STACK ✦ MERN ✦ ENGINEER ✦ ';
  return (
    <div className="relative h-28 w-28 xl:h-32 xl:w-32">
      <svg viewBox="0 0 100 100" className="hud-spin h-full w-full" aria-hidden="true">
        <defs>
          <path id="hud-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-white/60" style={{ fontSize: '8.6px', fontWeight: 700 }}>
          {/* textLength = circumference (2π·38), so the text closes the circle exactly */}
          <textPath href="#hud-circle" textLength="238" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-sm font-black text-white">
        KD
      </span>
    </div>
  );
}

/** Corner HUD over the hero: live local time, coordinates, badge. Desktop only. */
export default function HeroHud() {
  const time = useLiveClock('Asia/Kolkata');
  return (
    <>
      <div className="pointer-events-none absolute left-8 xl:left-12 bottom-10 z-30 hidden lg:flex flex-col gap-2 font-mono text-[11px] text-white/55">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          Available for full-time roles &amp; freelance
        </span>
        <span>
          IST <time className="text-white/80 tabular-nums">{time}</time> · {COORDS}
        </span>
        <span>Himachal Pradesh, India</span>
      </div>
      <div className="pointer-events-none absolute right-8 xl:right-12 top-28 z-30 hidden lg:block" aria-hidden="true">
        <SpinBadge />
      </div>
    </>
  );
}
