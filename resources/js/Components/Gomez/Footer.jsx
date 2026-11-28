import { Link } from '@inertiajs/react';
import Icon from '../Icon';
import { NAV_ITEMS } from './Navbar';

export default function Footer() {
    return (
        <footer className="bg-rg-deep/80 py-12 shadow-[0_-1px_8px_rgba(0,0,0,0.04)]">
            <div className="rg-wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="flex flex-col gap-2">
                    <p className="flex flex-wrap items-center gap-2 text-xl font-semibold">
                        Robimae S. Gomez
                        <span className="rounded-full bg-rg-surface-3 px-2 py-0.5 text-xs font-medium text-rg-accent-soft">
                            Aspiring Software Engineer
                        </span>
                    </p>
                    <p className="text-[13px] leading-5 text-rg-muted">
                        &copy; 2026 RG.dev. Architected with technical precision and craft.
                        <br />
                        Fonts: Plus Jakarta Sans and JetBrains Mono (SIL OFL).
                    </p>
                </div>
                <nav aria-label="Footer">
                    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-rg-muted">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.id}>
                                <a className="hover:text-rg-accent-light" href={`#${item.id}`}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Link className="text-rg-accent-light hover:underline" href="/gundran">
                                Switch to Gundran »
                            </Link>
                        </li>
                    </ul>
                </nav>
                <ul className="flex items-center gap-4 text-rg-muted">
                    <li>
                        <a href="mailto:ugcgomezrobimae@gmail.com" className="block rounded-lg p-2 hover:text-rg-accent-light" aria-label="Email Robimae">
                            <Icon name="mail" />
                        </a>
                    </li>
                    <li>
                        <a href="https://www.facebook.com/" className="block rounded-lg p-2 hover:text-rg-accent-light" aria-label="Facebook profile">
                            <Icon name="facebook" />
                        </a>
                    </li>
                    <li>
                        <a href="https://github.com/" className="block rounded-lg p-2 hover:text-rg-accent-light" aria-label="GitHub profile">
                            <Icon name="github" />
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
}
