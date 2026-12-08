import { Link, useParams } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Check } from 'lucide-react';
import PageShell, { SectionTitle } from '../components/PageShell';
import { CASE_STUDIES, getCaseStudy } from '../data/caseStudies';
import { usePageTitle } from '../lib/usePageTitle';

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

function Meta({ label, children }) {
  return (
    <div className="py-4 border-t border-zinc-200">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{label}</dt>
      <dd className="mt-1.5 text-[15px] text-zinc-800">{children}</dd>
    </div>
  );
}

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);
  usePageTitle(study ? `${study.title} — Case study` : null);
  if (!study) return <NotFoundPage />;

  const index = CASE_STUDIES.indexOf(study);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];
  const liveIsInternal = study.liveUrl?.startsWith('/');

  return (
    <PageShell>
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 py-2 -my-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft size={16} aria-hidden="true" /> All work
      </Link>

      <motion.header initial="hidden" animate="show" variants={fade} className="mt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">{study.title}</p>
        <h1 className="mt-3 text-[clamp(1.75rem,5vw,2.6rem)] font-semibold leading-[1.15] tracking-tight text-zinc-900">
          {study.headline}
        </h1>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tech stack">
          {study.stack.map((t) => (
            <li key={t} className="rounded-full border border-zinc-200 px-3 py-1 text-[13px] text-zinc-600">
              {t}
            </li>
          ))}
        </ul>
      </motion.header>

      <motion.figure
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm"
      >
        <img
          src={study.image}
          alt={`${study.title} screenshot`}
          className="w-full aspect-[16/10] object-cover object-top"
          decoding="async"
        />
      </motion.figure>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_220px]">
        <div className="space-y-12 min-w-0">
          <section>
            <SectionTitle>Overview</SectionTitle>
            <p className="text-[17px] leading-relaxed text-zinc-700">{study.overview}</p>
          </section>

          <section>
            <SectionTitle>What I built</SectionTitle>
            <ul className="space-y-3">
              {study.built.map((item) => (
                <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-zinc-700">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <Check size={13} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <SectionTitle>What I learned</SectionTitle>
            <p className="text-[17px] leading-relaxed text-zinc-700">{study.learnings}</p>
          </section>
        </div>

        <aside className="md:sticky md:top-28 md:self-start">
          <dl className="md:sticky md:top-28">
            <Meta label="Client">{study.client}</Meta>
            <Meta label="Role">{study.role}</Meta>
            <Meta label="Type">{study.type}</Meta>
            <div className="pt-5 border-t border-zinc-200 flex flex-col gap-2.5">
              {study.liveUrl && (
                liveIsInternal ? (
                  <Link to={study.liveUrl} className="inline-flex items-center justify-between rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors">
                    You're on it <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ) : (
                  <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors">
                    Visit live site <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )
              )}
              {study.repoUrl && (
                <a href={study.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-800 hover:border-zinc-400 transition-colors">
                  <span className="inline-flex items-center gap-2"><Github size={16} aria-hidden="true" /> Source code</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </dl>
        </aside>
      </div>

      {/* Next case study */}
      <Link
        to={`/work/${next.slug}`}
        className="group mt-20 flex items-center gap-5 rounded-2xl border border-zinc-200 p-4 sm:p-5 hover:border-zinc-400 hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all"
      >
        <img src={next.image} alt="" className="h-16 w-24 sm:h-20 sm:w-32 shrink-0 rounded-lg object-cover object-top bg-zinc-100" loading="lazy" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Next case study</p>
          <p className="mt-1 text-lg font-semibold text-zinc-900 truncate">{next.title}</p>
        </div>
        <ArrowRight size={20} className="shrink-0 text-zinc-500 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" aria-hidden="true" />
      </Link>
    </PageShell>
  );
}
