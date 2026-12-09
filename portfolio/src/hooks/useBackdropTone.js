import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// Works out whether the page is dark or light behind a fixed bar at the bottom
// of the screen, so the bar can flip to the opposite colour and stay readable.
// It reads the real background colour of the section under the bar, so new
// sections and pages are picked up without any extra markup.

const colorCache = new Map();
let probe;

// Any CSS colour (rgb, hex, oklch…) -> [r, g, b, a] in sRGB via a 1px canvas.
function toRGBA(color) {
  const hit = colorCache.get(color);
  if (hit) return hit;
  if (!probe) {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    probe = c.getContext("2d", { willReadFrequently: true });
  }
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = "#000";
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  const rgba = [r, g, b, a / 255];
  colorCache.set(color, rgba);
  return rgba;
}

// Nearest ancestor (or the element itself) with a mostly opaque background.
function solidBackground(el) {
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const [r, g, b, a] = toRGBA(getComputedStyle(n).backgroundColor);
    if (a >= 0.6) return [r, g, b];
  }
  return [12, 17, 32]; // site background (#0c1120)
}

function sampleTone() {
  const x = Math.round(window.innerWidth / 2);
  const y = Math.max(0, window.innerHeight - 48);
  const hit = document
    .elementsFromPoint(x, y)
    .find((el) => !el.closest("[data-backdrop-ignore]") && el !== document.documentElement);
  if (!hit) return "dark";
  const base = hit.closest("section, footer") || hit;
  const [r, g, b] = solidBackground(base);
  const luma = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luma < 0.5 ? "dark" : "light";
}

// Returns "dark" or "light" — the tone of the page behind the bottom bar.
export function useBackdropTone() {
  const [tone, setTone] = useState("dark");
  const { pathname } = useLocation();

  useEffect(() => {
    let timer = 0;
    let last = 0;
    const update = () => {
      timer = 0;
      last = performance.now();
      try {
        const next = sampleTone();
        setTone((prev) => (prev === next ? prev : next));
      } catch { /* leave the current tone */ }
    };
    const schedule = () => {
      if (timer) return;
      timer = window.setTimeout(update, Math.max(0, 90 - (performance.now() - last)));
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Sections are lazy-loaded and the loading screen fades out, so re-check
    // a few times while the page settles.
    const settle = [60, 400, 1800, 3500].map((ms) => window.setTimeout(update, ms));
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      settle.forEach(clearTimeout);
      clearTimeout(timer);
    };
  }, [pathname]);

  return tone;
}
