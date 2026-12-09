import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageShell from '../components/PageShell';
import { usePageTitle } from '../lib/usePageTitle';
import { CASE_STUDIES } from '../data/caseStudies';

export default function NotFoundPage() {
  usePageTitle('Page not found');
  const { pathname } = useLocation();

  return (
    <PageShell>
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Error 404</p>
      <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">This page doesn't exist.</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-zinc-600">
        Nothing lives at <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-[0.9em] text-zinc-800 [overflow-wrap:anywhere]">{pathname}</code>.
        The link may be old, or there's a typo in the address.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </Link>
        <Link
          to="/#contact"
          className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-5 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          Contact Kapil
        </Link>
      </div>

      <h2 className="mt-16 text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">You might be looking for</h2>
      <ul className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
        {[
          { to: '/about', label: 'About & journey' },
          { to: '/skills', label: 'Skills & stack' },
          ...CASE_STUDIES.map((c) => ({ to: `/work/${c.slug}`, label: `Case study: ${c.title}` })),
        ].map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="group flex items-center justify-between py-4 text-base font-medium text-zinc-800 hover:text-zinc-950">
              {l.label}
              <ArrowRight size={18} aria-hidden="true" className="text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-900" />
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
