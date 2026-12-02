import { motion } from 'framer-motion';
import { Highlighter } from "@/components/ui/highlighter";
import { GraduationCap, Briefcase, Microscope, Terminal, Activity, Github } from 'lucide-react';

const QUAL_DATA = [
    {
        category: "Education",
        icon: <GraduationCap size={20} />,
        items: [
            {
                title: "H.P. Technical University",
                subtitle: "B.Tech – CS & Engineering",
                period: "2023 – 2027",
                status: "Ongoing",
                color: "indigo"
            },
            {
                title: "Him Academy Public School",
                subtitle: "Senior Secondary (Non-Med)",
                period: "Class XII – 2021",
                color: "indigo"
            }
        ]
    },
    {
        category: "Experience",
        icon: <Briefcase size={20} />,
        items: [
            {
                title: "Zippin Full-Stack Solutions",
                subtitle: "Founder & Lead Developer",
                period: "Jan 2023 – Present",
                status: "Active",
                color: "emerald"
            },
            {
                title: "Project Architecture",
                subtitle: "Multi-store Systems & E-Com",
                period: "Scalable Solutions",
                color: "emerald"
            }
        ]
    },
    {
        category: "Open Source",
        icon: <Github size={20} />,
        items: [
            { title: "Wellfire Ecommerce", subtitle: "MERN Stack Storefront", status: "Public", color: "purple" },
            { title: "Hotspot Inventory", subtitle: "Multi-store Management", color: "purple" },
            { title: "Sahityaa Sangamm", subtitle: "Laravel E-Com Engine", status: "Active", color: "purple" }
        ]
    },
    {
        category: "Research",
        icon: <Microscope size={20} />,
        items: [
            { title: "AI Attendance", subtitle: "Facial Recognition logging", color: "pink" },
            { title: "Virtual Class Platform", subtitle: "Real-time collaboration", color: "pink" }
        ]
    }
];

const ACCENT = {
    indigo:  'text-indigo-300 bg-indigo-500/10 border-indigo-500/25',
    emerald: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    purple:  'text-purple-300 bg-purple-500/10 border-purple-500/25',
    pink:    'text-pink-300 bg-pink-500/10 border-pink-500/25',
};

const reveal = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] } }),
};

export default function Education() {
    return (
        <section
            id="education"
            className="relative w-full py-20 md:py-32 flex flex-col items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(160deg, #0a0518 0%, #080d1a 55%, #0c1120 100%)' }}
        >
            {/* Background Decorations */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:60px_60px]" />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10"
                    style={{ background: 'radial-gradient(circle at center, rgba(129,140,248,0.15) 0%, transparent 70%)', filter: 'blur(100px)' }}
                />
            </div>

            <div className="relative z-10 w-full section-wrap">
                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-80px' }}
                    className="flex flex-col items-center text-center mb-12 md:mb-20"
                >
                    <motion.div variants={reveal} className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-5">
                        <Terminal size={20} className="text-indigo-400" aria-hidden="true" />
                    </motion.div>
                    <motion.p variants={reveal} custom={1} className="text-indigo-400 text-xs font-black tracking-[0.4em] uppercase mb-4">
                        Academic Journey
                    </motion.p>
                    <motion.h2 variants={reveal} custom={2} className="text-[clamp(2.4rem,10vw,6rem)] font-bold text-white tracking-tighter leading-none">
                        <Highlighter action="underline" color="rgba(129,140,248,0.45)" strokeWidth={3}>
                            Qualifications
                        </Highlighter>
                    </motion.h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 max-w-5xl mx-auto">
                    {QUAL_DATA.map((node, idx) => (
                        <motion.div
                            key={node.category}
                            variants={reveal}
                            custom={idx}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, margin: '-60px' }}
                            className="relative group rounded-3xl border border-white/[0.07] bg-white/[0.025] p-6 md:p-7 hover:border-indigo-400/25 hover:bg-white/[0.04] transition-colors duration-500"
                        >
                            {/* Header */}
                            <div className="flex items-center gap-3 mb-7">
                                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500/20 transition-all duration-500" aria-hidden="true">
                                    {node.icon}
                                </div>
                                <h3 className="text-white/80 text-[11px] font-black tracking-[0.3em] uppercase">
                                    {node.category}
                                </h3>
                            </div>

                            {/* List Items */}
                            <ul className="space-y-6 relative z-10">
                                {node.items.map((item) => (
                                    <li key={item.title} className="group/item relative pl-4 border-l-2 border-white/[0.08] hover:border-indigo-500/50 transition-colors duration-300">
                                        <div className="flex items-start justify-between gap-3">
                                            <p className="text-white font-bold text-[15px] leading-snug group-hover/item:text-indigo-300 transition-colors">
                                                {item.title}
                                            </p>
                                            {item.status && (
                                                <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[9px] font-black border uppercase tracking-widest shrink-0 ${ACCENT[item.color] ?? ACCENT.emerald}`}>
                                                    <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" aria-hidden="true" />
                                                    {item.status}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-white/55 text-[13px] font-medium leading-relaxed mt-1">
                                            {item.subtitle}
                                        </p>
                                        {item.period && (
                                            <p className="text-white/40 text-[10px] font-black tracking-widest uppercase mt-2">
                                                {item.period}
                                            </p>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-14 md:mt-20 flex flex-col items-center gap-4"
                    aria-hidden="true"
                >
                    <div className="h-10 w-px bg-gradient-to-b from-transparent via-indigo-500/30 to-transparent" />
                    <div className="flex items-center gap-3 text-white/30">
                        <Activity size={12} className="text-indigo-400/60" />
                        <span className="text-[9px] font-bold tracking-[0.4em] uppercase">End of Knowledge Base</span>
                        <Activity size={12} className="text-indigo-400/60" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
