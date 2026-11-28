import { useEffect, useRef, useState } from 'react';

/** Returns the id of the section that is currently in the middle of the screen. */
export function useActiveSection(ids, rootMargin = '-40% 0px -55% 0px') {
    const [active, setActive] = useState(ids[0]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
            { rootMargin },
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return active;
}

/** Reveals portfolio sections once they enter the viewport. */
export function useScrollReveal() {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

        const sections = document.querySelectorAll(
            '.theme-cg main > section:not(#home), .theme-rg main > section:not(#home)',
        );
        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
        );

        sections.forEach((section) => {
            section.classList.add('scroll-reveal');
            observer.observe(section);
        });

        return () => observer.disconnect();
    }, []);
}

/** Becomes true (once) when the element scrolls into view. */
export function useInView(threshold = 0.4) {
    const ref = useRef(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setInView(true);
                    observer.disconnect();
                }
            },
            { threshold },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold]);

    return [ref, inView];
}
