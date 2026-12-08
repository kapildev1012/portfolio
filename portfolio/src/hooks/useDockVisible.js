import { useEffect, useRef, useState } from "react";

// Tuck the dock away while reading (scrolling down), bring it back on
// scroll-up or at the very top/bottom so it never sits on top of content.
export function useDockVisible() {
    const [visible, setVisible] = useState(true);
    const lastY = useRef(0);
    useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                raf = 0;
                const y = window.scrollY;
                const max = document.documentElement.scrollHeight - window.innerHeight;
                const delta = y - lastY.current;
                if (y < 120 || y > max - 80) setVisible(true);
                else if (delta > 6) setVisible(false);
                else if (delta < -6) setVisible(true);
                lastY.current = y;
            });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
    }, []);
    return visible;
}

