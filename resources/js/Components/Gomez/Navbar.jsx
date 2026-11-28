import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import Icon from '../Icon';

export const NAV_ITEMS = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contacts' },
];

export default function Navbar({ active }) {
    const [open, setOpen] = useState(false);
    const menuBtn = useRef(null);
    const panel = useRef(null);

    // Lock page scroll, focus the first link and close on Escape while the mobile menu is open.
    useEffect(() => {
        document.body.classList.toggle('overflow-hidden', open);
        if (open) panel.current?.querySelector('a')?.focus();

        const onKey = (e) => {
            if (e.key === 'Escape' && open) {
                setOpen(false);
                menuBtn.current?.focus();
            }
        };
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.classList.remove('overflow-hidden');
        };
    }, [open]);

    // Close the drawer when the screen becomes desktop-sized.
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)');
        const onChange = (e) => e.matches && setOpen(false);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-50 bg-rg-bg/80 shadow-sm shadow-black/10 backdrop-blur-xl">
                <div className="rg-wrap flex h-20 items-center justify-between gap-4">
                    <a href="#home" className="rounded text-xl font-semibold tracking-tight">
                        RG<span className="text-rg-accent">.dev</span>
                    </a>

                    <nav aria-label="Main" className="hidden lg:block">
                        <ul className="flex items-center gap-8">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.id}>
                                    <a
                                        className="rg-nav-link"
                                        href={`#${item.id}`}
                                        aria-current={active === item.id ? 'true' : undefined}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-3 sm:gap-4">
                        <Link
                            href="/"
                            className="hidden items-center gap-2 rounded-full bg-rg-surface-3/60 px-3 py-1.5 text-xs font-medium tracking-wide text-rg-accent-light transition hover:bg-rg-surface-3 xl:flex"
                        >
                            <span className="font-semibold">G²</span> Duo Home
                        </Link>
                        <a href="#contact" className="rg-btn rg-btn-primary hidden !px-4 !py-2 sm:inline-flex">
                            Get in Touch
                        </a>
                        <span
                            className="flex size-8 items-center justify-center rounded-full bg-rg-surface-3 text-xs font-semibold text-rg-accent-light"
                            aria-hidden="true"
                        >
                            RG
                        </span>
                        <button
                            ref={menuBtn}
                            type="button"
                            className="rounded-lg p-2 text-rg-ink hover:bg-rg-surface-3 lg:hidden"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Close main menu' : 'Open main menu'}
                            onClick={() => setOpen((v) => !v)}
                        >
                            <Icon name="menu" className="size-6" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Backdrop + slide-in mobile menu */}
            <button
                type="button"
                tabIndex={-1}
                aria-hidden={!open}
                aria-label="Close main menu"
                onClick={() => setOpen(false)}
                className={`fixed inset-0 z-[60] bg-black/70 transition-opacity duration-300 lg:hidden ${
                    open ? 'visible opacity-100' : 'invisible opacity-0'
                }`}
            />
            <nav
                id="mobile-menu"
                ref={panel}
                aria-label="Mobile"
                aria-hidden={!open}
                inert={!open}
                className={`fixed inset-y-0 right-0 z-[70] flex w-72 max-w-[80vw] flex-col bg-rg-bg p-5 shadow-2xl transition-[translate] duration-300 ease-out lg:hidden ${
                    open ? 'visible translate-x-0' : 'invisible translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between border-b border-rg-surface-3 pb-5">
                    <span className="text-lg font-semibold">Menu</span>
                    <button
                        type="button"
                        className="rounded-lg p-2 text-rg-ink hover:bg-rg-surface-3"
                        aria-label="Close main menu"
                        onClick={() => {
                            setOpen(false);
                            menuBtn.current?.focus();
                        }}
                    >
                        <Icon name="close" className="size-6" />
                    </button>
                </div>
                <ul className="flex flex-col gap-2 pt-6">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                            <a
                                className="rg-nav-link block rounded-xl px-3 py-3 !text-base"
                                href={`#${item.id}`}
                                aria-current={active === item.id ? 'true' : undefined}
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                    <li>
                        <Link href="/" className="rg-nav-link block rounded-xl px-3 py-3 !text-base">
                            ← Duo Home
                        </Link>
                    </li>
                </ul>
            </nav>
        </>
    );
}
