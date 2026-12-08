import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import SkillIcon from '../SkillIcon';
import { SKILL_GROUPS, SKILL_COUNT } from '../../data/skills';

const GROUP_COLORS = ['#818cf8', '#38bdf8', '#f472b6', '#34d399', '#fbbf24', '#fb7185', '#a78bfa'];

function Key({ item, color, state, onEnter }) {
  const lit = state === 'lit';
  const dim = state === 'dim';
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onClick={onEnter}
      aria-label={item.name}
      className="skill-key group relative aspect-square rounded-[10px] md:rounded-xl outline-none"
      style={{ '--key-color': color }}
      data-state={state}
    >
      <span
        className={`absolute inset-0 flex items-center justify-center rounded-[inherit] border p-[22%] transition-all duration-200 ${
          lit
            ? 'border-[var(--key-color)] bg-[#1b2340] -translate-y-[3px] shadow-[0_6px_0_#05070d,0_0_22px_var(--key-color)]'
            : 'border-white/10 bg-[#161d33] shadow-[0_5px_0_#05070d] group-hover:-translate-y-[2px] group-active:translate-y-[3px] group-active:shadow-[0_2px_0_#05070d]'
        } ${dim ? 'opacity-35' : 'opacity-100'}`}
      >
        <SkillIcon item={item} theme="dark" />
      </span>
    </button>
  );
}

/** Tilted 3D keyboard: every skill is a keycap, grouped by colour. */
export default function SkillKeyboard() {
  const [active, setActive] = useState(null); // group name
  const [hovered, setHovered] = useState(null); // skill name

  const keys = useMemo(
    () => SKILL_GROUPS.flatMap((g, gi) => g.items.map((item) => ({ item, group: g.group, color: GROUP_COLORS[gi % GROUP_COLORS.length] }))),
    []
  );

  const status = hovered
    ? `${hovered} · ${keys.find((k) => k.item.name === hovered)?.group}`
    : active
      ? `${active} · ${SKILL_GROUPS.find((g) => g.group === active)?.items.length} keys`
      : 'Hover a key or an area';

  return (
    <div className="section-wrap mt-16 md:mt-24" onMouseLeave={() => { setActive(null); setHovered(null); }}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:items-center">
        {/* Areas list */}
        <ul className="space-y-1.5" aria-label="Skill areas">
          {SKILL_GROUPS.map((g, gi) => {
            const isActive = active === g.group;
            const color = GROUP_COLORS[gi % GROUP_COLORS.length];
            return (
              <li key={g.group}>
                <button
                  type="button"
                  onMouseEnter={() => { setActive(g.group); setHovered(null); }}
                  onFocus={() => { setActive(g.group); setHovered(null); }}
                  onClick={() => { setActive(isActive ? null : g.group); setHovered(null); }}
                  aria-pressed={isActive}
                  className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                    isActive ? 'border-white/20 bg-white/[0.06]' : 'border-transparent hover:bg-white/[0.03]'
                  }`}
                >
                  <span className="font-mono text-xs text-white/35 w-5">{String(gi + 1).padStart(2, '0')}</span>
                  <span className="h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: color, boxShadow: isActive ? `0 0 12px ${color}` : 'none' }} aria-hidden="true" />
                  <span className={`flex-1 font-bold ${isActive ? 'text-white' : 'text-white/70'}`}>{g.group}</span>
                  <span className="font-mono text-xs text-white/40">×{g.items.length}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Keyboard */}
        <div className="keyboard-stage">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="keyboard-board rounded-[22px] md:rounded-[28px] border border-white/10 bg-gradient-to-b from-[#1e2742] to-[#0b1020] p-3 md:p-5"
          >
            <div className="grid grid-cols-7 sm:grid-cols-9 lg:grid-cols-10 gap-2 md:gap-2.5">
              {keys.map(({ item, group, color }) => (
                <Key
                  key={item.name}
                  item={item}
                  color={color}
                  state={hovered === item.name || (!hovered && active === group) ? 'lit' : active && active !== group ? 'dim' : 'idle'}
                  onEnter={() => { setHovered(item.name); setActive(group); }}
                />
              ))}
            </div>
          </motion.div>
          <div className="mt-6 flex items-center justify-between gap-4 font-mono text-[11px] md:text-xs text-white/45" aria-live="polite">
            <span>{SKILL_COUNT} keys · {SKILL_GROUPS.length} areas</span>
            <span className="text-right text-white/75">{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
