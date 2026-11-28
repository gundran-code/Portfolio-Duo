import { Link } from '@inertiajs/react';

export default function SiteFooter() {
    return (
        <footer className="border-t border-white/5 bg-duo-panel/60 px-6 py-10">
            <div className="mx-auto flex max-w-[1230px] flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
                <p className="flex items-baseline gap-3">
                    <span className="font-script text-4xl">Gundran</span>
                    <span className="font-script text-2xl text-duo-slate">&amp;</span>
                    <span className="font-script text-4xl">Gomez</span>
                </p>
                <p className="font-mono text-xs text-duo-slate">&copy; 2026 Gundran &amp; Gomez · IT ELEC01 Midterm Laboratory Activity</p>
                <nav aria-label="Footer" className="flex gap-4 font-mono text-xs text-duo-slate">
                    <Link href="/gundran" className="hover:text-white">Gundran</Link>
                    <span aria-hidden="true">/</span>
                    <Link href="/gomez" className="hover:text-white">Gomez</Link>
                </nav>
            </div>
        </footer>
    );
}
