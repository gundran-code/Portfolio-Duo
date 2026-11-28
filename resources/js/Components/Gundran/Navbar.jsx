import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';

export const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
];

const LINK =
    'block rounded-lg px-3 py-3 text-base text-cg-muted hover:bg-cg-tint hover:text-cg-primary ' +
    'aria-[current=true]:bg-cg-tint aria-[current=true]:font-bold aria-[current=true]:text-cg-primary ' +
    'md:rounded-none md:border-b-2 md:border-transparent md:px-0 md:py-2 md:text-sm md:hover:bg-transparent ' +
    'md:aria-[current=true]:border-cg-primary md:aria-[current=true]:bg-transparent';

export default function Navbar({ active }) {
    const [open, setOpen] = useState(false);
    const toggle = useRef(null);
    const nav = useRef(null);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape' && open) {
                setOpen(false);
                toggle.current?.focus();
            }
        };
        const onClick = (e) => {
            if (!open) return;
            if (nav.current?.contains(e.target) || toggle.current?.contains(e.target)) return;
            setOpen(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('click', onClick);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('click', onClick);
        };
    }, [open]);

    useEffect(() => {
        if (open) nav.current?.querySelector('a')?.focus();
    }, [open]);

    return (
        <header id="site-header" className="sticky top-0 z-40 border-b border-cg-line bg-cg-paper px-4 sm:px-6 lg:px-10">
            <div className="relative flex h-16 items-center justify-between gap-4">
                <a href="#home" className="truncate text-base font-extrabold sm:text-lg">
                    Czarina <span className="text-cg-primary">Gundran</span>
                </a>

                <button
                    ref={toggle}
                    type="button"
                    aria-expanded={open}
                    aria-controls="site-nav"
                    aria-label={open ? 'Close menu' : 'Open menu'}
                    onClick={() => setOpen((v) => !v)}
                    className="ml-auto flex items-center gap-2 rounded-md border border-cg-line px-3 py-2 text-sm font-bold text-cg-ink hover:border-cg-primary hover:text-cg-primary md:hidden"
                >
                    <Icon name={open ? 'close' : 'menu'} className="size-5" />
                    <span className="hidden min-[380px]:inline">Menu</span>
                </button>

                <nav id="site-nav" ref={nav} aria-label="Main" className={`cg-nav ${open ? 'is-open' : ''}`}>
                    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7 lg:gap-9">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    className={LINK}
                                    aria-current={active === item.id ? 'true' : undefined}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link
                                href="/"
                                className="block rounded-lg px-3 py-3 text-base font-bold text-cg-primary hover:bg-cg-tint md:rounded-full md:border md:border-cg-line md:px-3 md:py-1.5 md:text-sm"
                            >
                                ← Duo Home
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}
