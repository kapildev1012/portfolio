import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, Send, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SKILL_COUNT } from '../../data/skills';
import { useDockVisible } from '../../hooks/useDockVisible';

const WHATSAPP = 'https://wa.me/917650965133';
const EMAIL = 'kapil16072004@gmail.com';
const RESUME_URL = 'https://drive.google.com/file/d/1RcR8AhLy9C1x4r4t_iYanBT3v9iCfzEx/view';

// Answers come from Kapil's resume — no AI service, so they're instant and exact.
const QA = [
  {
    q: 'What does Kapil build?',
    keys: ['build', 'make', 'do', 'work on', 'projects', 'project'],
    a: 'Full-stack MERN apps for real businesses: a multi-store inventory system for Hotspot and Wellfire, a gym membership platform, an Amazon-style marketplace, plus AI tools like a face-recognition attendance system.',
  },
  {
    q: 'Where does he work now?',
    keys: ['work now', 'job', 'company', 'zippin', 'currently', 'founder', 'experience'],
    a: 'He founded Zippin Full-Stack Solutions in January 2023 and leads development there, handling everything from requirements to deployment. He is also doing a B.Tech in CSE at HPTU (2023–2027).',
  },
  {
    q: "What's his tech stack?",
    keys: ['stack', 'tech', 'skills', 'languages', 'react', 'node', 'mongo'],
    a: `React, Next.js, Node.js, Express and MongoDB day to day, with Tailwind, Redux, Socket.IO, JWT and WebRTC. On the data side: Python, OpenCV, Pandas and Scikit-learn. ${SKILL_COUNT} technologies in total on the Skills page.`,
    link: { to: '/skills', label: 'See the full stack' },
  },
  {
    q: 'Tell me about Hotspot SmartStock',
    keys: ['hotspot', 'smartstock', 'inventory', 'wellfire'],
    a: 'A multi-store inventory and order system for café chains: store-wise dashboards, live order updates over Socket.IO, revenue analytics and JWT roles for owners and staff. Two food-chain clients use it.',
    link: { to: '/work/hotspot-smartstock', label: 'Read the case study' },
  },
  {
    q: 'Has he led anything?',
    keys: ['lead', 'leader', 'leadership', 'fest', 'event', 'hackathon', 'organis', 'organiz'],
    a: 'He hosted and organised the HPTU Tech Fest for 500+ students, and was selected as group leader for several DSA and AI/ML project teams.',
  },
  {
    q: 'How can I hire Kapil?',
    keys: ['hire', 'contact', 'reach', 'email', 'whatsapp', 'available', 'freelance', 'role', 'resume', 'cv'],
    a: `He's open to full-time roles, internships and freelance work. Message him on WhatsApp, email ${EMAIL}, or use the contact form.`,
    link: { href: RESUME_URL, label: 'View resume' },
  },
];

function answerFor(text) {
  const t = text.toLowerCase();
  let best = null, bestScore = 0;
  for (const item of QA) {
    const score = item.keys.reduce((n, k) => n + (t.includes(k) ? k.length : 0), 0);
    if (score > bestScore) { best = item; bestScore = score; }
  }
  return best ?? {
    a: "I only know what's on Kapil's resume. For anything else, message him directly — he usually replies the same day.",
    link: { href: WHATSAPP, label: 'Message on WhatsApp' },
  };
}

function Bubble({ from, children }) {
  return (
    <div data-from={from} className={`flex ${from === 'me' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${
        from === 'me' ? 'bg-indigo-500 text-white rounded-br-md' : 'bg-white/[0.07] text-white/85 rounded-bl-md'
      }`}>
        {children}
      </div>
    </div>
  );
}

function LinkOut({ link }) {
  if (!link) return null;
  const cls = 'mt-2 inline-block text-[13px] font-semibold text-indigo-300 underline underline-offset-4 hover:text-white';
  return link.to
    ? <Link to={link.to} className={cls}>{link.label}</Link>
    : <a href={link.href} target="_blank" rel="noopener noreferrer" className={cls}>{link.label}</a>;
}

export default function AskKapil() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [draft, setDraft] = useState('');
  const listRef = useRef(null);
  const toggleRef = useRef(null);
  const wasOpen = useRef(false);
  // tuck the buttons away while reading (scrolling down), like the dock
  const scrollVisible = useDockVisible();
  const visible = open || scrollVisible;

  // Scroll only inside the panel (scrollIntoView would also move the page),
  // so the newest question sits at the top with its answer below it.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mine = list.querySelectorAll('[data-from="me"]');
    const last = mine[mine.length - 1];
    list.scrollTo({ top: last ? last.offsetTop - 12 : 0, behavior: 'smooth' });
  }, [msgs]);
  // Focus the question box on open (not on touch screens, where it would pop the
  // keyboard), and hand focus back to the toggle when the panel closes.
  useEffect(() => {
    if (open) {
      if (window.matchMedia('(pointer: fine)').matches) {
        setTimeout(() => document.getElementById('ask-input')?.focus(), 120);
      }
    } else if (wasOpen.current) {
      toggleRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (text) => {
    const q = text.trim();
    if (!q) return;
    const item = QA.find((x) => x.q === q) ?? answerFor(q);
    setMsgs((m) => [...m, { from: 'me', text: q }, { from: 'bot', text: item.a, link: item.link }]);
    setDraft('');
  };

  const asked = new Set(msgs.filter((m) => m.from === 'me').map((m) => m.text));

  return (
    <aside
      aria-label="Quick contact"
      className={`fixed right-4 md:right-6 bottom-[88px] md:bottom-6 z-[60] flex flex-col items-end gap-3 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-6'
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Quick answers about Kapil"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            style={{ transformOrigin: 'bottom right' }}
            className="flex h-[min(520px,calc(100dvh-180px))] w-[min(360px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d1325] shadow-[0_20px_60px_rgba(0,0,0,0.5),6px_6px_0_rgba(129,140,248,0.45)]"
            data-lenis-prevent
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-sm font-black text-white">KD</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-white">Ask about Kapil</p>
                <p className="text-[11px] text-white/45">Quick answers from his resume</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white">
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div ref={listRef} className="relative flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-4">
              <Bubble from="bot">Hi! I can answer quick questions about Kapil's work, skills and how to reach him. Pick one below or type your own.</Bubble>
              {msgs.map((m, i) => (
                <Bubble key={i} from={m.from}>
                  {m.text}
                  {m.link && <div><LinkOut link={m.link} /></div>}
                </Bubble>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                {QA.filter((x) => !asked.has(x.q)).map((x) => (
                  <button key={x.q} type="button" onClick={() => ask(x.q)} className="rounded-lg border border-white/15 px-2.5 py-1.5 text-left text-[12px] text-white/75 hover:border-indigo-400 hover:text-white transition-colors">
                    {x.q}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); ask(draft); }} className="flex items-center gap-2 border-t border-white/10 p-2.5">
              <label htmlFor="ask-input" className="sr-only">Your question</label>
              <input
                id="ask-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about his work, skills…"
                className="min-w-0 flex-1 rounded-lg bg-white/[0.06] px-3 py-2.5 text-[14px] text-white placeholder:text-white/35 outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <button type="submit" aria-label="Ask" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white hover:bg-indigo-400 transition-colors">
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Message Kapil on WhatsApp"
        className="hidden md:flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#25D366] text-white shadow-lg shadow-black/30 transition-transform hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? 'Close quick answers' : 'Ask about Kapil'}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-lg shadow-indigo-900/40 transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-500"
      >
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
        {!open && msgs.length === 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0c1120] bg-emerald-400" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
