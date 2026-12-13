import { motion } from "framer-motion";
import { scrollToTop } from "../lib/scroll";
import { useDockVisible } from "../hooks/useDockVisible";
import { useBackdropTone } from "../hooks/useBackdropTone";
import { Dock, DockIcon } from "./ui/dock";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./ui/tooltip";
import { Separator } from "@radix-ui/react-separator";
import { buttonVariants } from "./ui/button";
import { Home as HomeIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = {
    LinkedIn: (props) => (
        <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M20.47,2H3.53A1.45,1.45,0,0,0,2.06,3.43V20.57A1.45,1.45,0,0,0,3.53,22H20.47a1.45,1.45,0,0,0,1.47-1.43V3.43A1.45,1.45,0,0,0,20.47,2ZM8.09,18.74h-3v-9h3ZM6.59,8.48h0a1.56,1.56,0,1,1,0-3.12,1.57,1.57,0,1,1,0,3.12ZM18.91,18.74h-3V13.91c0-1.21-.43-2-1.52-2A1.65,1.65,0,0,0,12.85,13a2,2,0,0,0-.1.73v5h-3s0-8.18,0-9h3V11A3,3,0,0,1,15.46,9.5c2,0,3.45,1.29,3.45,4.06Z" />
        </svg>
    ),
    GitHub: (props) => (
        <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M12,2.2467A10.00042,10.00042,0,0,0,8.83752,21.73419c.5.08752.6875-.21247.6875-.475,0-.23749-.01251-1.025-.01251-1.86249C7,19.85919,6.35,18.78423,6.15,18.22173A3.636,3.636,0,0,0,5.125,16.8092c-.35-.1875-.85-.65-.01251-.66248A2.00117,2.00117,0,0,1,6.65,17.17169a2.13742,2.13742,0,0,0,2.91248.825A2.10376,2.10376,0,0,1,10.2,16.65923c-2.225-.25-4.55-1.11254-4.55-4.9375a3.89187,3.89187,0,0,1,1.025-2.6875,3.59373,3.59373,0,0,1,.1-2.65s.83747-.26251,2.75,1.025a9.42747,9.42747,0,0,1,5,0c1.91248-1.3,2.75-1.025,2.75-1.025a3.59323,3.59323,0,0,1,.1,2.65,3.869,3.869,0,0,1,1.025,2.6875c0,3.83747-2.33752,4.6875-4.5625,4.9375a2.36814,2.36814,0,0,1,.675,1.85c0,1.33752-.01251,2.41248-.01251,2.75,0,.26251.1875.575.6875.475A10.0053,10.0053,0,0,0,12,2.2467Z" />
        </svg>
    ),
    Twitter: (props) => (
        <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
        </svg>
    ),
    Mail: (props) => (
        <svg fill="currentColor" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M64 128Q64 113 73 105 81 96 96 96L416 96Q431 96 440 105 448 113 448 128L448 144 256 272 64 144 64 128ZM256 328L448 200 448 384Q448 416 416 416L96 416Q64 416 64 384L64 200 256 328Z" />
        </svg>
    ),
};

const SOCIALS = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kapil-dev-2a48103a7/', icon: ICONS.LinkedIn },
    { name: 'GitHub', url: 'https://github.com/kapildev1012', icon: ICONS.GitHub },
    { name: 'X', url: 'https://x.com/kapildev921390', icon: ICONS.Twitter },
    { name: 'Email', url: 'mailto:kapil16072004@gmail.com', icon: ICONS.Mail }
];

// The bar is solid black over light sections and flips to white over dark
// ones, so it always stands out from whatever is behind it.
const TONES = {
    // page behind is light -> black bar
    light: {
        bar: "bg-black border-white/15 text-white shadow-[0_14px_40px_-10px_rgba(0,0,0,0.55)]",
        icon: "text-white/75 hover:text-white hover:bg-white/15 focus-visible:ring-indigo-400",
        divider: "bg-white/20",
    },
    // page behind is dark -> white bar
    dark: {
        bar: "bg-white border-black/10 text-black shadow-[0_14px_40px_-10px_rgba(0,0,0,0.8)]",
        icon: "text-black/70 hover:text-black hover:bg-black/10 focus-visible:ring-indigo-600",
        divider: "bg-black/15",
    },
};

export default function SocialMagnet() {
    const visible = useDockVisible();
    const tone = TONES[useBackdropTone()];
    const handleHomeClick = (e) => {
        e.preventDefault();
        scrollToTop();
    };

    return (
        <motion.nav
            aria-label="Social links"
            data-backdrop-ignore
            data-tone={tone === TONES.light ? "black" : "white"}
            initial={{ y: 100, x: "-50%", opacity: 0 }}
            animate={visible ? { y: 0, x: "-50%", opacity: 1 } : { y: 120, x: "-50%", opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 26, delay: visible ? 0.15 : 0 }}
            className="fixed left-1/2 z-50 [@media(max-height:520px)]:hidden"
            style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))', pointerEvents: visible ? 'auto' : 'none' }}
            aria-hidden={visible ? undefined : true}
        >
            <TooltipProvider>
                <Dock className={cn("border rounded-full px-2.5 md:px-3 py-1.5 h-auto flex items-center gap-1 md:gap-1.5 transition-[background-color,border-color,color,box-shadow] duration-500 ease-out", tone.bar)}>
                    <DockIcon>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <motion.a
                                    href="#"
                                    onClick={handleHomeClick}
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label="Home"
                                    className={cn(
                                        buttonVariants({ variant: "ghost", size: "icon" }),
                                        "size-11 md:size-11 rounded-full focus-visible:ring-2 transition-colors duration-500",
                                        tone.icon
                                    )}
                                >
                                    <HomeIcon className="size-5" aria-hidden="true" />
                                </motion.a>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="text-[10px] font-black uppercase tracking-widest">Back to top</p>
                            </TooltipContent>
                        </Tooltip>
                    </DockIcon>
                    <Separator orientation="vertical" className={cn("h-5 w-px transition-colors duration-500", tone.divider)} />
                    {SOCIALS.map((social, idx) => (
                        <DockIcon key={social.name}>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <motion.a
                                        href={social.url}
                                        {...(social.url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                                        whileHover={{ scale: 1.2, rotate: -5, y: -4 }}
                                        whileTap={{ scale: 0.9 }}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.7 + (idx * 0.1) }}
                                        aria-label={social.name}
                                        className={cn(
                                            buttonVariants({ variant: "ghost", size: "icon" }),
                                            "size-11 md:size-11 rounded-full focus-visible:ring-2 transition-colors duration-500",
                                        tone.icon
                                        )}
                                    >
                                        <social.icon className="size-5" aria-hidden="true" />
                                    </motion.a>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p className="text-[10px] font-black uppercase tracking-widest">{social.name}</p>
                                </TooltipContent>
                            </Tooltip>
                        </DockIcon>
                    ))}
                </Dock>
            </TooltipProvider>
        </motion.nav>
    );
}