import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Mail } from 'lucide-react';

const WHATSAPP_NUMBER = '917650965133';
const EMAIL = 'kapil16072004@gmail.com';

const TOPICS = ['Job opportunity', 'Freelance project', 'Collaboration', 'Something else'];

// "What's this about?" chips — a radio group styled as buttons
const TopicRow = ({ value, onChange }) => (
  <fieldset className="flex flex-col md:flex-row md:items-start border-t border-black/10 py-7 md:py-12">
    <legend className="sr-only">What's this about?</legend>
    <div className="w-full md:w-1/4 mb-4 md:mb-0 md:pt-2" aria-hidden="true">
      <span className="text-[11px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-black/50">About</span>
    </div>
    <div className="w-full md:w-3/4 flex flex-wrap gap-2.5">
      {TOPICS.map((t) => {
        const selected = value === t;
        return (
          <label
            key={t}
            className={`cursor-pointer select-none rounded-full border-2 px-4 md:px-5 py-2.5 text-sm md:text-base font-bold transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-indigo-400 ${
              selected
                ? 'border-black bg-black text-white shadow-[3px_3px_0_#818cf8] -translate-x-px -translate-y-px'
                : 'border-black/15 text-black/70 hover:border-black/50'
            }`}
          >
            <input type="radio" name="topic" value={t} checked={selected} onChange={() => onChange(t)} className="sr-only" />
            {t}
          </label>
        );
      })}
    </div>
  </fieldset>
);

const SimpleRow = ({ label, id, type = "text", value, onChange, placeholder, isTextArea = false, autoComplete }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="flex flex-col md:flex-row md:items-start border-t border-black/10 py-7 md:py-12 transition-colors duration-700 group focus-within:border-black/30">
      {/* Label */}
      <div className="w-full md:w-1/4 mb-3 md:mb-0 md:pt-3">
        <label
          htmlFor={id}
          className="text-[11px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-black/50 group-hover:text-black group-focus-within:text-black transition-colors duration-500"
        >
          {label}
        </label>
      </div>

      {/* Input Field */}
      <div className="w-full md:w-3/4 relative">
        {isTextArea ? (
          <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            required
            rows={3}
            className="contact-input w-full bg-transparent border-none outline-none text-black font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl placeholder:text-black/30 min-h-[110px] resize-none leading-tight tracking-tighter"
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            required
            autoComplete={autoComplete}
            className="contact-input w-full bg-transparent border-none outline-none text-black font-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl placeholder:text-black/30 leading-tight tracking-tighter"
          />
        )}

        {/* Dynamic Underline */}
        <div aria-hidden="true" className={`absolute -bottom-2 left-0 h-[3px] bg-black transition-all duration-700 ease-out ${isFocused ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
      </div>
    </div>
  );
};

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', topic: TOPICS[0] });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Encode the whole message — raw "&", "#", "?" or "%" in a user's message
    // used to cut it off or break the WhatsApp link.
    const text = encodeURIComponent(
      `*New message from portfolio*\n\n*Name:* ${form.name.trim()}\n*Email:* ${form.email.trim()}\n*About:* ${form.topic}\n*Message:* ${form.message.trim()}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setForm({ name: '', email: '', message: '', topic: TOPICS[0] });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="relative w-full bg-white text-black overflow-hidden pt-8 md:pt-16">
      <div className="relative z-10 section-wrap">

        {/* Aesthetic Header */}
        <div className="mb-10 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            <h2 className="text-[clamp(3.25rem,14vw,10rem)] font-black tracking-tighter leading-[0.85] uppercase">
              Let's Talk<span className="text-indigo-500">.</span>
            </h2>
            <p className="mt-5 md:mt-8 text-black/55 text-base md:text-lg font-medium tracking-tight max-w-xl">
              Available for freelance projects and full-time roles. Send a message on WhatsApp, or email{' '}
              <a href={`mailto:${EMAIL}`} className="text-black underline decoration-black/25 underline-offset-4 hover:decoration-black [overflow-wrap:anywhere]">kapil16072004<wbr />@gmail.com</a>.
            </p>
          </motion.div>
        </div>

        {/* Minimalist Manifest */}
        <div className="border-b border-black/10">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                role="status"
                className="flex flex-col items-center justify-center py-20 md:py-32 text-center"
              >
                <Sparkles size={48} className="text-black mb-8" aria-hidden="true" />
                <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">Message ready.</h3>
                <p className="text-black/55 mt-4 text-sm md:text-base font-medium uppercase tracking-[0.15em]">Finish sending it in WhatsApp</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col"
              >
                <SimpleRow
                  label="Your Name"
                  id="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
                <SimpleRow
                  label="Email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
                <TopicRow value={form.topic} onChange={(topic) => setForm({ ...form, topic })} />
                <SimpleRow
                  label="Message"
                  id="message"
                  value={form.message}
                  onChange={handleChange}
                  isTextArea
                  placeholder="Tell me about your project…"
                />

                {/* Submission Node */}
                <div className="flex flex-col-reverse md:flex-row md:items-center justify-between py-10 md:py-20 gap-8 md:gap-12 border-t border-black/10">
                  <p className="text-black/45 text-[10px] font-black uppercase tracking-[0.3em] max-w-[260px] leading-relaxed">
                    Opens WhatsApp with your message pre-filled.
                  </p>

                  <button
                    type="submit"
                    className="group flex items-center justify-between md:justify-start gap-6 md:gap-12 transition-transform active:scale-[0.98] w-full md:w-auto"
                  >
                    <span className="text-[clamp(1.75rem,7vw,4.5rem)] font-black uppercase tracking-tighter leading-[0.95] md:group-hover:translate-x-4 transition-transform duration-700 text-left">
                      Send Message
                    </span>
                    <span className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 rounded-full bg-black text-white flex items-center justify-center transition-all duration-700 group-hover:scale-110 group-hover:bg-indigo-600 shadow-2xl overflow-hidden">
                      <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 stroke-[3]" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="py-10 md:py-14 flex justify-center">
          <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 py-3 px-2 text-xs font-bold uppercase tracking-[0.25em] text-black/50 hover:text-black transition-colors">
            <Mail size={14} aria-hidden="true" /> Prefer email?
          </a>
        </div>

      </div>
    </section>
  );
}