import { Head } from '@inertiajs/react';
import DuoContact from '../Components/Landing/DuoContact';
import Hero from '../Components/Landing/Hero';
import PortfolioSection from '../Components/Landing/PortfolioSection';
import SiteFooter from '../Components/Landing/SiteFooter';
import SiteHeader from '../Components/Landing/SiteHeader';

export default function Landing({ gomezProjects, gundranProjects }) {
    return (
        <div className="theme-duo min-h-screen">
            <Head title="Gundran & Gomez | BSIT Portfolio Duo" />
            <SiteHeader />
            <main>
                <Hero />

                <PortfolioSection
                    id="gundran"
                    accent="purple"
                    eyebrow="UI/UX & Front-end"
                    code="G-01"
                    last="Gundran"
                    first="Czarina"
                    intro="BSIT student who loves building beautiful, functional websites, clean layouts, and thoughtful interface design."
                    href="/gundran"
                    other={{ name: 'Gomez', href: '/gomez', arrow: '»', cls: 'border-duo-cyan/40 bg-duo-cyan/10 text-duo-cyan' }}
                    projects={gundranProjects}
                    snapshotTitle="Skills Snapshot"
                    snapshotText="HTML5, Tailwind CSS, JavaScript, Figma, Canva"
                    cta="Open Gundran Portfolio «"
                />

                <PortfolioSection
                    id="gomez"
                    accent="cyan"
                    eyebrow="Web & Mobile Dev"
                    code="R-02"
                    last="Gomez"
                    first="Robimae"
                    intro="3rd year BSIT student exploring web development, object-oriented programming, and Flutter apps."
                    href="/gomez"
                    other={{ name: 'Gundran', href: '/gundran', arrow: '«', cls: 'border-duo-purple/40 bg-duo-purple/10 text-purple-300' }}
                    projects={gomezProjects}
                    snapshotTitle="Skills Snapshot"
                    snapshotText="HTML, CSS, Java, Flutter, Microsoft Office"
                    cta="Open Gomez Portfolio »"
                />

                <DuoContact />
            </main>
            <SiteFooter />
        </div>
    );
}
