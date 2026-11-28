import { Link } from '@inertiajs/react';
import Icon from '../Icon';

export default function SiteHeader() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-duo-panel/70 backdrop-blur-xl">
            <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between gap-4 px-6">
                <Link href="/" className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-gradient-to-r from-duo-cyan to-duo-purple">
                        <span className="flex size-9 items-center justify-center rounded-full bg-[#06070c] text-sm font-bold tracking-tight">G²</span>
                    </span>
                    <span className="leading-tight">
                        <span className="block text-sm font-semibold uppercase tracking-[0.05em] sm:text-base">Gundran &amp; Gomez</span>
                        <span className="block font-mono text-[10px] tracking-[0.1em] text-duo-slate sm:text-[11px]">Duo Portfolio</span>
                    </span>
                </Link>

                <nav aria-label="Portfolios" className="hidden items-center rounded-full border border-white/10 bg-black/40 p-1.5 md:flex">
                    <Link href="/" className="rounded-full bg-gradient-to-r from-sky-500 to-violet-600 px-5 py-2 text-sm font-semibold tracking-wide text-white shadow-lg shadow-violet-950/30">Home</Link>
                    <Link href="/gundran" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium tracking-wide text-slate-300 transition hover:bg-white/5 hover:text-white">
                        <span className="size-2 rounded-full bg-duo-purple" />
                        Gundran
                    </Link>
                    <Link href="/gomez" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium tracking-wide text-slate-300 transition hover:bg-white/5 hover:text-white">
                        Gomez
                        <span className="size-2 rounded-full bg-duo-cyan" />
                    </Link>
                    <Link href="#gundran" className="rounded-full px-4 py-2 text-sm font-medium tracking-wide text-slate-300 transition hover:bg-white/5 hover:text-white">About</Link>
                </nav>

                <a href="#contact" className="flex items-center gap-2 rounded-full border border-sky-400/50 bg-slate-950/50 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.05em] transition hover:border-violet-400 hover:bg-white/5 sm:text-sm">
                    <Icon name="send" className="size-3.5 text-duo-cyan" />
                    <span className="hidden sm:inline">Contact Us</span>
                </a>
            </div>
        </header>
    );
}
