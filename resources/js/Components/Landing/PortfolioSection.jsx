import { Link } from '@inertiajs/react';
import Icon from '../Icon';
import { formatMonthYear } from '../../lib/format';

const ACCENTS = {
    cyan: {
        pill: 'border-duo-cyan/40 bg-duo-cyan/10 text-duo-cyan',
        text: 'text-duo-cyan',
        italic: 'text-duo-cyan',
        cta: 'bg-duo-cyan text-black shadow-[0_0_20px_rgba(0,210,255,0.4)]',
        switch: 'border-duo-cyan/40 bg-duo-cyan/10 text-duo-cyan',
        glow: 'bg-duo-cyan/10',
        icon: 'bg-duo-cyan/15 text-duo-cyan',
    },
    purple: {
        pill: 'border-duo-purple/40 bg-duo-purple/10 text-purple-300',
        text: 'text-purple-300',
        italic: 'text-purple-400',
        cta: 'bg-duo-purple text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]',
        switch: 'border-duo-purple/40 bg-duo-purple/10 text-purple-300',
        glow: 'bg-duo-purple/10',
        icon: 'bg-duo-purple/15 text-purple-300',
    },
};

/** One person's block on the landing page. The cards are real records from the Projects CRUD. */
export default function PortfolioSection({ id, accent, eyebrow, code, last, first, intro, other, href, projects, snapshotTitle, snapshotText, cta }) {
    const a = ACCENTS[accent];

    return (
        <section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden px-6 py-20">
            <div className={`pointer-events-none absolute -top-24 left-1/2 size-96 -translate-x-1/2 rounded-full blur-[120px] ${a.glow}`} />
            <div className="relative mx-auto max-w-[1232px]">
                <header className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
                    <div>
                        <p className="flex flex-wrap items-center gap-3">
                            <span className={`rounded border px-2.5 py-0.5 font-mono text-xs font-medium uppercase ${a.pill}`}>{eyebrow}</span>
                            <span className="font-mono text-sm text-duo-slate">Solo Archive // {code}</span>
                        </p>
                        <h2 id={`${id}-title`} className="mt-3 font-display text-5xl font-medium leading-[1.2]">
                            {last} , <em className={a.italic}>{first}</em>
                        </h2>
                        <p className="mt-3 max-w-xl text-lg leading-6 text-duo-slate">{intro}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <a href="#top" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-mono text-xs text-duo-slate hover:text-white">
                            ↑ Top Composition
                        </a>
                        <Link href={other.href} className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs ${other.cls}`}>
                            Switch to {other.name} {other.arrow}
                        </Link>
                    </div>
                </header>

                {projects.length === 0 ? (
                    <p className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-duo-slate">No projects yet.</p>
                ) : (
                    <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((p) => (
                            <li key={p.id}>
                                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-lg shadow-black/20">
                                    <div className="relative flex min-h-48 flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-slate-900 to-[#05060b] p-5">
                                        {p.image_url && (
                                            <>
                                                <img src={p.image_url} alt="" className="absolute inset-0 size-full object-cover opacity-40" loading="lazy" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#05060b] via-[#05060b]/75 to-transparent" />
                                            </>
                                        )}
                                        <div className="relative flex items-center justify-between font-mono text-[11px] uppercase">
                                            <span className={a.text}>{p.category}</span>
                                            <span className="text-duo-slate">{formatMonthYear(p.date_completed)}</span>
                                        </div>
                                        <div className="relative mt-12">
                                            <h3 className="font-display text-2xl italic leading-8">{p.title}</h3>
                                            <p className="mt-1 line-clamp-2 text-sm text-duo-slate">{p.description}</p>
                                        </div>
                                    </div>
                                    <div className="mt-5 flex items-center justify-between gap-3">
                                        <p className="flex flex-wrap gap-2">
                                            {p.tech_list.slice(0, 2).map((t) => (
                                                <span key={t} className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-slate-300">{t}</span>
                                            ))}
                                        </p>
                                        <a href={`${href}#projects`} className={`inline-flex shrink-0 items-center gap-1.5 font-mono text-xs ${a.text}`}>
                                            View <Icon name="external" className="size-3" />
                                        </a>
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}

                <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3">
                        <span className={`flex size-10 items-center justify-center rounded-xl ${a.icon}`}>
                            <Icon name="layers" className="size-5" />
                        </span>
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-[0.05em]">{snapshotTitle}</h3>
                            <p className="text-xs text-duo-slate">{snapshotText}</p>
                        </div>
                    </div>
                    <Link href={href} className={`rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.05em] transition hover:brightness-110 ${a.cta}`}>
                        {cta}
                    </Link>
                </div>
            </div>
        </section>
    );
}
