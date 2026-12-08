// Renders a skill's brand icon (or letter mark) in its brand colour.
// On dark backgrounds, near-black brand colours (Next.js, Express, GitHub,
// Vercel…) switch to white so they stay visible.

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function skillColor(hex, theme) {
  if (theme === 'dark' && luminance(hex) < 0.06) return '#f4f4f5';
  if (theme === 'light' && luminance(hex) > 0.8) return '#18181b';
  return hex;
}

// Letter marks are text, so they need 4.5:1 against the tile. Blend the
// brand colour toward white (dark tiles) or black (light tiles) until it passes.
function readableTextColor(hex, theme) {
  const bg = theme === 'dark' ? 0.012 : 1; // ~#161d33 tile vs white
  const n = parseInt(hex.slice(1), 16);
  const rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const target = theme === 'dark' ? 255 : 0;
  for (let t = 0; t <= 1; t += 0.1) {
    const mixed = rgb.map((v) => Math.round(v + (target - v) * t));
    const out = '#' + mixed.map((v) => v.toString(16).padStart(2, '0')).join('');
    const L = luminance(out);
    const ratio = (Math.max(L, bg) + 0.05) / (Math.min(L, bg) + 0.05);
    if (ratio >= 4.5) return out;
  }
  return theme === 'dark' ? '#ffffff' : '#000000';
}

export default function SkillIcon({ item, theme = 'light', className = 'h-full w-full' }) {
  const color = skillColor(item.hex, theme);
  if (item.path) {
    return (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label={item.name}>
        <path d={item.path} fill={color} />
      </svg>
    );
  }
  return (
    <span
      role="img"
      aria-label={item.name}
      className={`${className} flex items-center justify-center text-[0.8rem] font-bold tracking-tight leading-none`}
      style={{ color: readableTextColor(color, theme) }}
    >
      {item.mark}
    </span>
  );
}
