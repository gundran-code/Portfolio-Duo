import { Head, usePage } from '@inertiajs/react';
import Card from '../../Components/Gundran/Card';
import ContactForm from '../../Components/Gundran/ContactForm';
import Footer from '../../Components/Gundran/Footer';
import Navbar, { NAV_ITEMS } from '../../Components/Gundran/Navbar';
import ProjectCard from '../../Components/Gundran/ProjectCard';
import ProjectAddButton from '../../Components/ProjectAddButton';
import SectionTitle from '../../Components/Gundran/SectionTitle';
import { useActiveSection, useScrollReveal } from '../../lib/hooks';

const ABOUT_CARDS = [
    ['Goal', 'To become a professional front-end developer and create websites that people love using.'],
    ['Learning', "I'm currently deepening my knowledge of flutter, responsive design, and modern web development tools."],
    ['Strength', "I'm patient, detail-oriented, and committed to finishing what I start."],
    ['Interests', 'Web development, UI/UX design, graphic design, and discovering new tech. In terms of other things I am fond of playing badminton and loves watching any series or movies.'],
];

const SKILLS = [
    ['Front-end', ['HTML5', 'CSS', 'Tailwind CSS', 'JavaScript']],
    ['Design', ['Figma', 'Canva', 'Adobe Photoshop']],
    ['Tools', ['Basic Troubleshooting', 'Google Workspace', 'Microsoft Office', 'Windows and MacOS']],
    ['Soft skills', ['Teamwork', 'Communication', 'Critical Thinking', 'Creative']],
];

const EDUCATION = [
    ['Year to present', 'BS Information Technology', 'Urdaneta City University, Pangasinan'],
    ['2024', 'Seminar or training', 'LGU Natividad Pangasinan'],
    ['2022-2024', 'Senior high school', 'Movers Academy Inc - HUMSS STRAND'],
];

export default function Gundran({ projects }) {
    const active = useActiveSection(NAV_ITEMS.map((n) => n.id), '-35% 0px -60% 0px');
    useScrollReveal();
    const successMessage = usePage().props.flash?.success;

    return (
        <div className="theme-cg min-h-screen">
            <Head title="Czarina Gundran | Portfolio">
                <meta name="description" content="Czarina Gundran, BSIT student." />
            </Head>

            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-cg-primary focus:px-4 focus:py-2 focus:text-white"
            >
                Skip to content
            </a>

            <Navbar active={active} />

            <main id="main">
                {/* Home */}
                <section id="home" aria-labelledby="hero-title" className="scroll-mt-16 bg-cg-tint px-4 py-16 text-center sm:px-6 sm:py-24">
                    <div className="mx-auto max-w-2xl">
                        <img
                            src="/images/gundran/profile.jpg"
                            alt="Portrait of Czarina Gundran"
                            width="256"
                            height="256"
                            className="mx-auto mt-2 h-48 w-48 rounded-full border-4 border-white/80 object-cover object-top shadow-2xl shadow-violet-950/40 ring-4 ring-violet-300/30 sm:mt-3 sm:h-64 sm:w-64"
                        />
                        <p className="mt-6 font-bold text-violet-200">BSIT Student</p>
                        <h1 id="hero-title" className="mt-2 text-[clamp(2.1rem,9vw,3.75rem)] font-extrabold leading-[1.1] tracking-tight">
                            Czarina Gundran
                        </h1>
                        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-violet-100 sm:text-lg">
                            A BSIT student passionate about building beautiful and functional websites.
                        </p>
                        <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:justify-center min-[400px]:gap-4">
                            <a href="#about" className="rounded-lg bg-cg-primary px-8 py-3 font-bold text-white hover:opacity-90">About Me</a>
                            <a href="#contact" className="rounded-lg border-2 border-cg-primary bg-white px-8 py-2.5 font-bold text-cg-primary hover:bg-cg-paper">Contact Me</a>
                        </div>
                    </div>
                </section>

                {/* About */}
                <section id="about" aria-labelledby="about-title" className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-16">
                    <div className="mx-auto max-w-7xl">
                        <SectionTitle id="about-title" title="About me" lead="A BSIT student passionate about building beautiful and functional websites.." />
                        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,435px)_minmax(0,1fr)] lg:gap-8">
                            <Card className="sm:p-8">
                                <h3 className="text-2xl font-extrabold">Who I am</h3>
                                <p className="mt-4 leading-relaxed text-cg-muted">
                                    I'm Czarina Gundran, a BS Information Technology student at Urdaneta City University. I love creating simple and productive web pages and learning how things work behind the screen. My goal is to build digital experiences that are both useful and beautiful.
                                </p>
                                <blockquote className="mt-6 border-l-4 border-cg-primary pl-4 text-cg-ink">&ldquo;Consistency is the key to progress.&rdquo;</blockquote>
                            </Card>
                            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
                                {ABOUT_CARDS.map(([title, text]) => (
                                    <Card key={title}>
                                        <h3 className="text-lg font-extrabold">{title}</h3>
                                        <p className="mt-3 text-sm leading-relaxed text-cg-muted">{text}</p>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skills */}
                <section id="skills" aria-labelledby="skills-title" className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-16">
                    <div className="mx-auto max-w-7xl">
                        <SectionTitle id="skills-title" title="Skills" lead="Things I can use and explain." />
                        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
                            {SKILLS.map(([group, items]) => (
                                <Card key={group}>
                                    <h3 className="text-xl font-extrabold">{group}</h3>
                                    <ul className="mt-5 space-y-2">
                                        {items.map((item) => (
                                            <li key={item} className="rounded-lg bg-cg-tint px-3 py-2.5 text-sm">{item}</li>
                                        ))}
                                    </ul>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Public project gallery and submission entry point */}
                <section id="projects" aria-labelledby="projects-title" className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-16">
                    <div className="mx-auto max-w-7xl">
                        <div className="portfolio-project-heading">
                            <div className="portfolio-project-title">
                                <SectionTitle id="projects-title" title="Projects" lead="Things I have built and designed." />
                            </div>
                            <ProjectAddButton owner="gundran" />
                        </div>
                        {successMessage && <p role="status" className="portfolio-project-message">{successMessage}</p>}
                        {projects.length === 0 ? (
                            <p className="mt-10 rounded-2xl border border-cg-line bg-white p-8 text-center text-cg-muted">
                                No projects yet.
                            </p>
                        ) : (
                            <ul className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                                {projects.map((project) => (
                                    <li key={project.id}>
                                        <ProjectCard project={project} owner="gundran" />
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </section>

                {/* Education */}
                <section id="education" aria-labelledby="education-title" className="scroll-mt-16 bg-cg-paper px-4 py-16 sm:px-6 sm:py-20 lg:px-10 xl:px-16">
                    <div className="mx-auto max-w-7xl">
                        <SectionTitle id="education-title" title="Education" lead="Where I study and what I have learned." />
                        <ol className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
                            {EDUCATION.map(([when, title, school]) => (
                                <Card as="li" key={title}>
                                    <p className="inline-block rounded-full bg-cg-tint px-3 py-1 text-sm font-bold text-cg-primary">{when}</p>
                                    <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-cg-muted">{school}</p>
                                </Card>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 bg-cg-night px-4 py-16 text-white sm:px-6 sm:py-20">
                    <div className="mx-auto max-w-3xl">
                        <div className="mb-8 text-center">
                            <p className="font-bold uppercase tracking-[0.2em] text-cg-mist">Get in touch</p>
                            <h2 id="contact-title" className="mt-2 text-3xl font-extrabold sm:text-4xl">Let&rsquo;s talk</h2>
                            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-cg-mist">
                                Have a project idea or opportunity? Send me a message and let&rsquo;s start a conversation.
                            </p>
                            <a href="mailto:czarynnahsgsggundran121623@gmail.com" className="mt-4 inline-block font-bold text-white underline decoration-cg-mist underline-offset-4">
                                Email me directly
                            </a>
                        </div>
                        <ContactForm />
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
