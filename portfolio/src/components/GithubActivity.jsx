import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, GitCommitHorizontal, Github, Star, Users, FolderGit2 } from 'lucide-react';
import { ghFetch, GITHUB_USERNAME, LANG_COLORS, timeAgo } from '../lib/github';

const DAYS = 28;

function dayKey(d) {
  return d.toISOString().slice(0, 10);
}

function summarise(user, repos, events) {
  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((n, r) => n + (r.stargazers_count || 0), 0);

  const langCount = {};
  own.forEach((r) => { if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1; });
  const total = Object.values(langCount).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, n]) => ({ name, pct: Math.round((n / total) * 100), color: LANG_COLORS[name] || '#a1a1aa' }));

  // Activity per day for the last 4 weeks (public events only)
  const perDay = {};
  events.forEach((e) => {
    const k = e.created_at.slice(0, 10);
    const weight = e.type === 'PushEvent' ? (e.payload?.size || e.payload?.commits?.length || 1) : 1;
    perDay[k] = (perDay[k] || 0) + weight;
  });
  const today = new Date();
  const days = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - (DAYS - 1 - i));
    const k = dayKey(d);
    return { key: k, count: perDay[k] || 0 };
  });
  let streak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) streak++;
    else if (i === days.length - 1) continue; // today may not have activity yet
    else break;
  }
  const activeDays = days.filter((d) => d.count > 0).length;

  const recent = events
    .filter((e) => e.type === 'PushEvent')
    .slice(0, 3)
    .map((e) => ({
      id: e.id,
      repo: e.repo.name.replace(`${GITHUB_USERNAME}/`, ''),
      message: e.payload?.commits?.[e.payload.commits.length - 1]?.message?.split('\n')[0] || 'Pushed new commits',
      when: e.created_at,
      url: `https://github.com/${e.repo.name}`,
    }));

  const lastPushed = own.slice().sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];

  return { user, stars, languages, days, streak, activeDays, recent, lastPushed, repoCount: user.public_repos };
}

function Shell({ children }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#0d1117] p-5 sm:p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.25),transparent_65%)]" />
      {children}
    </div>
  );
}

function Header() {
  return (
    <div className="relative flex items-center justify-between gap-3">
      <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-emerald-300">
        <Github size={13} aria-hidden="true" /> GitHub <span className="hidden min-[400px]:inline">live</span> activity
      </span>
      <a
        href={`https://github.com/${GITHUB_USERNAME}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-[13px] font-semibold text-zinc-900 hover:bg-zinc-200 transition-colors"
      >
        Profile <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function GithubActivity() {
  const [state, setState] = useState({ status: 'loading' });

  useEffect(() => {
    const ctrl = new AbortController();
    Promise.all([
      ghFetch(`/users/${GITHUB_USERNAME}`, ctrl),
      ghFetch(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, ctrl),
      ghFetch(`/users/${GITHUB_USERNAME}/events/public?per_page=100`, ctrl),
    ])
      .then(([user, repos, events]) => setState({ status: 'ready', data: summarise(user, repos, events) }))
      .catch((err) => { if (err.name !== 'AbortError') setState({ status: 'error' }); });
    return () => ctrl.abort();
  }, []);

  const maxDay = useMemo(
    () => (state.data ? Math.max(1, ...state.data.days.map((d) => d.count)) : 1),
    [state.data]
  );

  if (state.status === 'loading') {
    return (
      <Shell>
        <Header />
        <div className="mt-6 grid gap-4 sm:grid-cols-[170px_1fr]" aria-busy="true" aria-label="Loading GitHub activity">
          <div className="h-40 rounded-2xl bg-white/5 animate-pulse" />
          <div className="space-y-3">
            <div className="h-16 rounded-xl bg-white/5 animate-pulse" />
            <div className="h-20 rounded-xl bg-white/5 animate-pulse" />
          </div>
        </div>
      </Shell>
    );
  }

  if (state.status === 'error') {
    return (
      <Shell>
        <Header />
        <p className="relative mt-6 text-[15px] leading-relaxed text-white/70">
          GitHub isn't responding right now (it limits how often a browser can ask). My repositories and recent commits
          are on my{' '}
          <a className="underline underline-offset-4 hover:text-white" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer">
            GitHub profile
          </a>.
        </p>
      </Shell>
    );
  }

  const d = state.data;
  // ring: share of the top language
  const top = d.languages[0];
  const circumference = 2 * Math.PI * 52;

  return (
    <Shell>
      <Header />

      <div className="relative mt-6 grid gap-4 sm:grid-cols-[170px_1fr]">
        {/* Ring + headline numbers */}
        <div className="flex sm:flex-col items-center gap-5 sm:gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="relative h-28 w-28 shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="9" />
              {(() => {
                let offset = 0;
                return d.languages.map((l) => {
                  const len = (l.pct / 100) * circumference;
                  const el = (
                    <motion.circle
                      key={l.name}
                      cx="60" cy="60" r="52" fill="none" stroke={l.color} strokeWidth="9" strokeLinecap="butt"
                      strokeDasharray={`${len} ${circumference - len}`}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset: -offset }}
                      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  );
                  offset += len;
                  return el;
                });
              })()}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold leading-none">{d.repoCount}</span>
              <span className="mt-1 text-[11px] font-semibold text-emerald-400">public repos</span>
            </div>
          </div>
          <dl className="grid grid-cols-1 gap-2 text-[13px] w-full">
            <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-1.5 text-white/50"><Star size={13} aria-hidden="true" /> Stars</dt><dd className="font-semibold">{d.stars}</dd></div>
            <div className="flex items-center justify-between gap-3"><dt className="flex items-center gap-1.5 text-white/50"><Users size={13} aria-hidden="true" /> Followers</dt><dd className="font-semibold">{d.user.followers}</dd></div>
            {top && <div className="flex items-center justify-between gap-3"><dt className="text-white/50">Top</dt><dd className="font-semibold">{top.name}</dd></div>}
          </dl>
        </div>

        <div className="min-w-0 space-y-4">
          {/* 4-week activity */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Last 4 weeks</p>
              {d.streak > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md bg-orange-500/15 px-2 py-0.5 text-[11px] font-bold text-orange-300">
                  <Flame size={12} aria-hidden="true" /> {d.streak}d streak
                </span>
              )}
            </div>
            <div className="mt-3 grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5" role="img" aria-label={`${d.activeDays} active days in the last 4 weeks`}>
              {d.days.map((day, i) => {
                const level = day.count === 0 ? 0 : Math.ceil((day.count / maxDay) * 4);
                const bg = ['bg-white/[0.06]', 'bg-emerald-900', 'bg-emerald-700', 'bg-emerald-500', 'bg-emerald-400'][level];
                return (
                  <motion.span
                    key={day.key}
                    title={`${day.key}: ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.012, duration: 0.3 }}
                    className={`aspect-square rounded-[4px] ${bg}`}
                  />
                );
              })}
            </div>
            <p className="mt-3 text-[12px] text-white/45">{d.activeDays} active days · public activity</p>
          </div>

          {/* Language bar */}
          {d.languages.length > 0 && (
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Languages across repos</p>
              <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-white/5">
                {d.languages.map((l) => (
                  <motion.span key={l.name} initial={{ width: 0 }} animate={{ width: `${l.pct}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} style={{ background: l.color }} />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {d.languages.map((l) => (
                  <li key={l.name} className="flex items-center gap-1.5 text-[12px] text-white/70">
                    <span className="h-2 w-2 rounded-full" style={{ background: l.color }} aria-hidden="true" />
                    {l.name} <span className="text-white/35">{l.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Recent commits */}
      <div className="relative mt-4">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/45">Recent commits</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" /> Live sync
          </span>
        </div>
        <ul className="mt-3 space-y-2">
          {(d.recent.length ? d.recent : d.lastPushed ? [{
            id: 'last', repo: d.lastPushed.name, message: d.lastPushed.description || 'Latest updates', when: d.lastPushed.pushed_at, url: d.lastPushed.html_url,
          }] : []).map((c) => (
            <li key={c.id}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 hover:border-white/25 transition-colors">
                <GitCommitHorizontal size={16} className="shrink-0 text-white/40" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-medium text-white/90">{c.message}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/45">
                    <FolderGit2 size={12} aria-hidden="true" /> {c.repo} · {timeAgo(c.when)}
                  </p>
                </div>
                <ArrowUpRight size={15} className="shrink-0 text-white/30 group-hover:text-white transition-colors" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
