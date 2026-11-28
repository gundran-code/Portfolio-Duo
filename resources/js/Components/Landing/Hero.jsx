import { Link } from '@inertiajs/react';

function ProfileCard({ href, image, name, role, accent }) {
    const palette = accent === 'cyan'
        ? {
            panel: 'border-sky-400/50 bg-gradient-to-br from-sky-500/45 via-blue-700/35 to-slate-950/60 shadow-[0_24px_70px_rgba(14,165,233,0.2)]',
            frame: 'border-sky-300/30 bg-sky-950/30',
            caption: 'border-sky-400/70',
            arrow: 'border-sky-400 text-sky-100 group-hover:bg-sky-500/20',
            dot: 'bg-sky-400',
        }
        : {
            panel: 'border-violet-400/50 bg-gradient-to-br from-violet-500/50 via-purple-700/35 to-slate-950/60 shadow-[0_24px_70px_rgba(139,92,246,0.22)]',
            frame: 'border-violet-300/30 bg-violet-950/30',
            caption: 'border-violet-400/70',
            arrow: 'border-violet-400 text-violet-100 group-hover:bg-violet-500/20',
            dot: 'bg-violet-400',
        };

    return (
        <Link
            href={href}
            aria-label={`Open ${name}'s portfolio`}
            className="group relative mx-auto block aspect-[0.95] w-full max-w-[550px]"
        >
            <span
                aria-hidden="true"
                className={`absolute inset-x-7 top-3 h-[78%] -rotate-[5deg] rounded-[2rem] border ${palette.panel} transition-transform duration-500 group-hover:-rotate-[2deg]`}
            />
            <div className={`absolute inset-x-4 top-0 h-[88%] overflow-hidden rounded-[2rem] border ${palette.frame}`}>
                <img src={image} alt="" className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className={`absolute inset-x-0 bottom-0 z-10 flex h-[92px] items-center justify-between rounded-[1.6rem] border bg-slate-950/90 px-6 shadow-xl shadow-black/30 backdrop-blur-xl ${palette.caption}`}>
                <span>
                    <span className="block text-3xl font-bold italic tracking-tight text-white">{name}</span>
                    <span className="mt-1 flex items-center gap-2 text-sm text-slate-200">
                        <span className={`size-2 rounded-full ${palette.dot}`} />
                        {role}
                    </span>
                </span>
                <span className={`flex size-12 shrink-0 items-center justify-center rounded-full border-2 text-2xl transition-colors ${palette.arrow}`} aria-hidden="true">
                    →
                </span>
            </div>
        </Link>
    );
}

export default function Hero() {
    return (
        <section
            id="top"
            aria-label="Choose a portfolio"
            className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#050916] px-4 pb-24 pt-[108px] sm:px-6 lg:pb-[88px] lg:pt-[88px]"
        >
            <div aria-hidden="true" className="pointer-events-none absolute -left-56 -top-56 h-[440px] w-[760px] -rotate-[15deg] rounded-[48%] bg-gradient-to-br from-blue-600/55 via-blue-800/25 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-64 -top-64 h-[440px] w-[900px] rotate-[13deg] rounded-[48%] bg-gradient-to-bl from-violet-700/45 via-purple-900/20 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-[330px] -left-64 h-[460px] w-[820px] rotate-[8deg] rounded-[50%] bg-gradient-to-tr from-blue-700/55 via-blue-900/20 to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-[350px] -right-64 h-[480px] w-[900px] -rotate-[8deg] rounded-[50%] bg-gradient-to-tl from-purple-700/55 via-violet-900/20 to-transparent" />

            <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(280px,auto)_minmax(0,1fr)] lg:gap-x-6">
                <div className="text-center md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1">
                    <p className="font-display text-sm tracking-[0.3em] text-slate-200 sm:text-base">
                        Two Minds <span className="text-sky-400">•</span> <span className="text-violet-300">One Vision</span>
                    </p>
                    <h1 className="mt-3 flex items-center justify-center gap-2 text-[clamp(6rem,13vw,11rem)] font-extrabold leading-none tracking-[-0.07em]">
                        <span className="bg-gradient-to-br from-sky-300 via-blue-500 to-cyan-400 bg-clip-text text-transparent">G</span>
                        <span className="text-white">&amp;</span>
                        <span className="bg-gradient-to-br from-violet-300 via-purple-500 to-fuchsia-400 bg-clip-text text-transparent">G</span>
                    </h1>
                    <p className="mt-4 font-display text-sm tracking-[0.12em] text-slate-200 sm:text-base">
                        Explore<span className="text-sky-400">.</span> <span className="text-sky-300">Connect.</span> Collaborate<span className="text-violet-300">.</span>
                    </p>
                    <div className="mx-auto mt-6 h-1 w-32 rounded-full bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500" />
                </div>

                <ProfileCard
                    href="/gundran"
                    image="/images/duo/gundran-cutout.png"
                    name="Gundran"
                    role="BSIT · UI/UX Designer"
                    accent="purple"
                />
                <ProfileCard
                    href="/gomez"
                    image="/images/duo/gomez-cutout.png"
                    name="Gomez"
                    role="BSIT · Web Developer"
                    accent="cyan"
                />
            </div>

            <a href="#gundran" className="relative z-10 mx-auto mt-12 flex items-center gap-4 text-center text-violet-200 lg:absolute lg:bottom-4 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
                <span aria-hidden="true" className="hidden h-px w-20 bg-gradient-to-r from-transparent to-violet-400/70 sm:block" />
                <span className="flex flex-col items-center gap-2">
                    <span className="flex h-11 w-7 items-start justify-center rounded-full border-2 border-violet-400/80 pt-2 shadow-[0_0_18px_rgba(139,92,246,0.2)]">
                        <span className="size-1.5 rounded-full bg-violet-300" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]">Scroll to Explore</span>
                </span>
                <span aria-hidden="true" className="hidden h-px w-20 bg-gradient-to-l from-transparent to-violet-400/70 sm:block" />
            </a>
        </section>
    );
}
