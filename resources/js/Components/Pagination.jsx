import { Link } from '@inertiajs/react';

/** Laravel paginator links -> buttons. */
export default function Pagination({ links }) {
    if (!links || links.length <= 3) return null;

    const clean = (label) => label.replace('&laquo;', '‹').replace('&raquo;', '›').replace('Previous', 'Prev').trim();

    return (
        <nav aria-label="Pagination" className="mt-6 flex flex-wrap justify-center gap-2">
            {links.map((link, i) =>
                link.url ? (
                    <Link
                        key={i}
                        href={link.url}
                        preserveScroll
                        className={`min-w-9 rounded-lg border px-3 py-1.5 text-center text-sm ${
                            link.active ? 'border-duo-cyan bg-duo-cyan/15 text-duo-cyan' : 'border-white/10 hover:bg-white/10'
                        }`}
                    >
                        {clean(link.label)}
                    </Link>
                ) : (
                    <span key={i} className="min-w-9 rounded-lg border border-white/5 px-3 py-1.5 text-center text-sm text-slate-600">
                        {clean(link.label)}
                    </span>
                ),
            )}
        </nav>
    );
}
