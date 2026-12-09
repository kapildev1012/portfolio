import { Github, Linkedin, Twitter, Mail, MapPin, ArrowUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { scrollToId, scrollToTop } from '../lib/scroll';

import kapilPortrait from '../assets/kapil_portrait.webp';

const NAV_LINKS = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
];

const SOCIAL_LINKS = [
    { name: 'GitHub', url: 'https://github.com/kapildev1012', icon: Github },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kapil-dev-2a48103a7/', icon: Linkedin },
    { name: 'X (Twitter)', url: 'https://x.com/kapildev921390', icon: Twitter },
];

export default function Footer() {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const scrollToSection = (e, id) => {
        e.preventDefault();
        // on the About / Skills / case-study pages, go home first
        if (pathname !== '/') navigate(`/#${id}`);
        else scrollToId(id);
    };

    return (
        <footer className="relative bg-black text-white pt-16 md:pt-24 pb-32 overflow-hidden border-t border-white/5">
            <div className="section-wrap w-full">

                {/* Main 4-Column Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_1.3fr] gap-10 sm:gap-12 xl:gap-8 mb-14 md:mb-20">

                    {/* Column 1: Bio & Photo */}
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 shadow-xl">
                                <img
                                    src={kapilPortrait}
                                    alt="Kapil Dev"
                                    width="64"
                                    height="64"
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-xl font-bold tracking-tight">Kapil Dev</p>
                                <p className="text-white/55 text-xs font-medium uppercase tracking-widest">Full-Stack Engineer</p>
                            </div>
                        </div>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                            Dedicated to building scalable web ecosystems and high-performance digital solutions with the MERN stack.
                        </p>
                    </div>

                    {/* Column 2: Navigation */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Navigation</h2>
                        <div className="flex flex-col gap-3">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.id}
                                    href={`#${link.id}`}
                                    onClick={(e) => scrollToSection(e, link.id)}
                                    className="py-1.5 -my-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors w-fit"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <Link to="/skills" className="py-1.5 -my-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors w-fit">
                                Skills &amp; Stack
                            </Link>
                            <Link to="/about" className="py-1.5 -my-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors w-fit">
                                About &amp; Journey
                            </Link>
                            <button
                                type="button"
                                onClick={scrollToTop}
                                className="py-1.5 -my-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors w-fit flex items-center gap-2"
                            >
                                Back to Top <ArrowUp size={14} aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    {/* Column 3: Socials */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Social Channels</h2>
                        <div className="flex flex-col gap-4">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-fit items-center gap-3 py-1.5 -my-1.5 text-sm font-medium text-white/65 hover:text-white transition-colors group"
                                >
                                    <social.icon size={18} aria-hidden="true" className="group-hover:scale-110 transition-transform" />
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 4: Contact */}
                    <div className="flex flex-col gap-6">
                        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/60">Contact</h2>
                        <div className="flex flex-col gap-5">
                            <div className="flex items-start gap-3">
                                <Mail size={18} aria-hidden="true" className="text-white/40 mt-0.5 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1">Email</span>
                                    <a href="mailto:kapil16072004@gmail.com" className="inline-block py-1 text-sm font-medium hover:text-indigo-400 transition-colors underline underline-offset-4 decoration-white/20 [overflow-wrap:anywhere]">
                                        kapil16072004@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <MapPin size={18} aria-hidden="true" className="text-white/40 mt-0.5 shrink-0" />
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest mb-1">Region</span>
                                    <span className="text-sm font-medium text-white/65">Himachal Pradesh, India</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-white/[0.08] text-xs text-white/60">
                    <p>© {new Date().getFullYear()} Kapil Dev. All rights reserved.</p>
                    <p>Built with React, Framer Motion &amp; Spline.</p>
                </div>
            </div>
        </footer>
    );
}
