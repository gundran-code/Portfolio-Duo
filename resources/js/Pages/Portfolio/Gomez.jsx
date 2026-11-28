import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import Card from '../../Components/Gomez/Card';
import ContactForm from '../../Components/Gomez/ContactForm';
import Footer from '../../Components/Gomez/Footer';
import Navbar, { NAV_ITEMS } from '../../Components/Gomez/Navbar';
import ProjectCard from '../../Components/Gomez/ProjectCard';
import ProjectDialog from '../../Components/Gomez/ProjectDialog';
import ProjectAddButton from '../../Components/ProjectAddButton';
import SectionTitle from '../../Components/Gomez/SectionTitle';
import SkillBar from '../../Components/Gomez/SkillBar';
import Icon from '../../Components/Icon';
import { useActiveSection, useScrollReveal } from '../../lib/hooks';

const TECHNICAL_SKILLS = [
    { name: 'HTML', detail: 'Semantic structure, modern layouts', levelLabel: 'Advanced', value: 88 },
    { name: 'CSS', detail: 'Flexbox, Grid, Responsive UI design', levelLabel: 'Proficient', value: 82 },
    { name: 'Basic Web Development', detail: 'Frontend fundamentals, interactive components', levelLabel: 'Developing', value: 75, tone: 'light' },
    { name: 'Java', detail: 'Object-oriented programming, logic development', levelLabel: 'Academic', value: 70, tone: 'deep' },
    { name: 'Microsoft Office', detail: 'Word, Excel, PowerPoint, Documentation', levelLabel: 'Expert', value: 92 },
];

const PERSONAL_SKILLS = [
    { icon: 'chat', title: 'Communication', text: 'Clear articulation, presentations, and technical documentation' },
    { icon: 'users', title: 'Teamwork', text: 'Collaborative problem solving and supportive peer programming' },
    { icon: 'clock', title: 'Time Management', text: 'Balancing academic coursework, project tasks, and firm deadlines' },
    { icon: 'bulb', title: 'Problem-Solving', text: 'Logical troubleshooting, debugging code, and creative thinking' },
    { icon: 'book', title: 'Willingness to Learn', text: 'Proactive self-starter eager for new technological challenges' },
];

const FAST_FACTS = [
    ['Age', '20 Years Old', ''],
    ['Academic Major', 'BS Information Technology', 'text-rg-accent-light'],
    ['Academic Standing', '3rd Year College', ''],
    ['Location', 'Rosales, Pangasinan', ''],
    ['Interests', 'Frontend, OOP, UI Design', 'text-rg-accent-soft'],
];

const COURSEWORK = [
    'Web Systems and Technologies',
    'Object-Oriented Programming (Java)',
    'Database Systems & Management',
    'Computer Networks & Systems',
    'Information Assurance & Security',
];

export default function Gomez({ projects }) {
    const active = useActiveSection(NAV_ITEMS.map((n) => n.id));
    useScrollReveal();
    const successMessage = usePage().props.flash?.success;
    const [selected, setSelected] = useState(null);

    return (
        <div className="theme-rg min-h-screen">
            <Head title="Robimae S. Gomez | BSIT Portfolio">
                <meta name="description" content="Portfolio of Robimae S. Gomez, a 3rd year BS Information Technology student interested in web development." />
            </Head>

            <a
                href="#main"
                className="absolute left-4 top-2 z-[60] -translate-y-20 rounded-full bg-rg-accent px-4 py-2 text-sm font-semibold text-rg-on-accent focus:translate-y-0"
            >
                Skip to main content
            </a>

            <Navbar active={active} />

            <main id="main" className="relative overflow-x-clip pt-20">
                <div className="pointer-events-none absolute -top-40 left-1/2 h-[22.5rem] w-[45rem] max-w-full -translate-x-1/2 rounded-full bg-rg-accent/10 blur-[140px]" aria-hidden="true" />

                {/* ============ 1. HOME / HERO ============ */}
                <section id="home" aria-labelledby="hero-title" className="rg-wrap grid items-center gap-10 pb-16 pt-12 lg:grid-cols-12 lg:gap-8 lg:py-24">
                    <div className="flex flex-col items-start gap-6 lg:col-span-7">
                        <p className="rounded-full bg-rg-surface-3/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.05em] text-rg-accent-soft">
                            <span className="mr-2 inline-block size-2.5 rounded-full bg-rg-accent align-middle" />
                            3rd Year BS Information Technology Student
                        </p>
                        <h1 id="hero-title" className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[4.375rem]">
                            Hello! Welcome to My Portfolio. I&rsquo;m{' '}
                            <span className="bg-gradient-to-r from-rg-accent via-rg-accent-light to-rg-accent-light bg-clip-text text-transparent">
                                Robimae&nbsp;S. Gomez
                            </span>
                        </h1>
                        <p className="max-w-2xl text-base leading-7 text-rg-muted sm:text-lg">
                            A 20-year-old 3rd Year Bachelor of Science in Information Technology student. I am passionate about technology, learning new skills, and exploring the world of web development. This portfolio showcases my background, skills, projects, and experiences as an IT student.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-3">
                            <a href="#projects" className="rg-btn rg-btn-primary">
                                Explore Projects <Icon name="arrow" className="size-3" />
                            </a>
                            <a href="#contact" className="rg-btn rg-btn-ghost">
                                Contact Me <Icon name="mail" className="size-4" />
                            </a>
                        </div>
                    </div>

                    <aside className="relative lg:col-span-5" aria-label="Profile snapshot">
                        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-rg-accent/20 to-rg-accent-light/10 opacity-75 blur-2xl" aria-hidden="true" />
                        <div className="relative mx-auto flex max-w-lg flex-col gap-6 rounded-3xl bg-rg-surface p-6 shadow-2xl shadow-black/25 sm:p-8">
                            <div className="flex flex-col items-center gap-4 text-center">
                                <img
                                    className="h-80 w-72 shrink-0 rounded-[2rem] object-cover shadow-lg shadow-black/20 sm:h-[23rem] sm:w-[18rem]"
                                    src="/images/gomez/profile.jpg"
                                    alt="Robimae S. Gomez"
                                />
                                <div>
                                    <p className="text-xl font-semibold">Robimae S. Gomez</p>
                                    <p className="mt-1 flex items-center justify-center gap-1.5 text-[13px] text-rg-accent-light">
                                        <Icon name="cap" className="size-4" />
                                        BSIT Undergraduate
                                    </p>
                                </div>
                            </div>
                            <dl className="grid grid-cols-3 gap-3 pt-2 text-center">
                                {[['3rd', 'Year Level'], ['5+', 'Core Skills'], ['100%', 'Dedicated']].map(([value, label]) => (
                                    <div key={label} className="rounded-xl bg-rg-surface-2 p-3">
                                        <dd className="text-xl font-bold text-rg-accent-light">{value}</dd>
                                        <dt className="text-xs font-medium uppercase tracking-wider text-rg-muted">{label}</dt>
                                    </div>
                                ))}
                            </dl>
                            <p className="flex items-center justify-between gap-3 rounded-xl bg-rg-surface-2 px-4 py-2.5 text-xs">
                                <span className="flex items-center gap-1.5 font-medium">
                                    <Icon name="pin" className="size-3.5 text-rg-accent" />
                                    Rosales, Pangasinan
                                </span>
                                <span className="font-semibold text-rg-accent-light">Active Student</span>
                            </p>
                        </div>
                    </aside>
                </section>

                {/* ============ 2. ABOUT ME ============ */}
                <section id="about" aria-labelledby="about-title" className="rg-section rg-wrap">
                    <SectionTitle id="about-title" title="About Me" lead="Get to know more about my passion and journey in tech" />
                    <div className="mt-12 grid gap-8 lg:grid-cols-12">
                        <Card className="flex flex-col gap-6 lg:col-span-7">
                            <h3 className="flex items-center gap-3 text-lg font-medium">
                                <Icon name="book" className="size-5 text-rg-accent" />
                                Biography &amp; Academic Background
                            </h3>
                            <p className="text-base leading-7 sm:text-lg">
                                I am Robimae S. Gomez, a 20-year-old BSIT student currently in my third year of college. I am interested in technology, computer systems, and web development. I enjoy learning new things, improving my skills, and taking on challenges that help me grow. As an IT student, I aim to improve my knowledge and gain more experience in creating useful and meaningful technology projects.
                            </p>
                            <ul className="grid gap-4 pt-4 sm:grid-cols-3">
                                {[
                                    ['code', 'Core Focus', 'Web Development & Systems Architecture'],
                                    ['bulb', 'Mindset', 'Continuous Learner & Creative Problem Solver'],
                                    ['flag', 'Future Goal', 'Full-stack Developer & Solutions Creator'],
                                ].map(([icon, title, text]) => (
                                    <li key={title} className="rg-tile">
                                        <Icon name={icon} className="size-5 text-rg-accent" />
                                        <h4 className="mt-2 text-sm font-semibold">{title}</h4>
                                        <p className="mt-2 text-[13px] leading-5 text-rg-muted">{text}</p>
                                    </li>
                                ))}
                            </ul>
                        </Card>

                        <div className="flex flex-col gap-4 lg:col-span-5">
                            <article className="flex flex-col gap-5 rounded-3xl bg-rg-surface-3 p-6 shadow-md shadow-black/10">
                                <h3 className="flex items-center gap-2 text-lg font-medium">
                                    <Icon name="bolt" className="size-5 text-rg-accent" />
                                    Fast Facts Overview
                                </h3>
                                <dl className="flex flex-col gap-3 text-sm">
                                    {FAST_FACTS.map(([label, value, tone]) => (
                                        <div key={label} className="flex flex-wrap justify-between gap-x-4 rounded-xl bg-rg-surface-2 p-3.5">
                                            <dt className="text-[13px] text-rg-muted">{label}</dt>
                                            <dd className={`font-semibold ${tone}`}>{value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </article>
                            <figure className="flex gap-4 rounded-3xl bg-rg-surface p-6">
                                <Icon name="quote" className="mt-1 size-5 shrink-0 text-rg-accent" />
                                <blockquote className="text-[13px] italic leading-5 text-rg-muted">
                                    &ldquo;Building meaningful technology starts with curiosity, steady discipline, and the willingness to learn every single day.&rdquo;
                                </blockquote>
                            </figure>
                        </div>
                    </div>
                </section>

                {/* ============ 3. SKILLS ============ */}
                <section id="skills" aria-labelledby="skills-title" className="rg-section rg-wrap">
                    <SectionTitle id="skills-title" title="Skills & Proficiencies" lead="Technologies and interpersonal qualities I cultivate" />
                    <div className="mt-12 grid gap-8 lg:grid-cols-2">
                        <Card className="flex flex-col gap-6">
                            <header className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <span className="rg-icon-box"><Icon name="code" /></span>
                                    <div>
                                        <h3 className="text-xl font-semibold">Technical Skills</h3>
                                        <p className="text-xs font-medium text-rg-muted">Core programming &amp; software tools</p>
                                    </div>
                                </div>
                                <span className="rg-chip shrink-0">5 Stacks</span>
                            </header>
                            <ul className="flex flex-col gap-5">
                                {TECHNICAL_SKILLS.map((skill) => (
                                    <SkillBar key={skill.name} {...skill} />
                                ))}
                            </ul>
                            <p className="mt-auto text-xs leading-5 text-rg-muted">
                                The bars show how comfortable I feel with each skill (my own rating), not a test score.
                            </p>
                        </Card>

                        <Card className="flex flex-col gap-6">
                            <header className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <span className="rg-icon-box"><Icon name="users" /></span>
                                    <div>
                                        <h3 className="text-xl font-semibold">Personal Skills</h3>
                                        <p className="text-xs font-medium text-rg-muted">Interpersonal and execution strengths</p>
                                    </div>
                                </div>
                                <span className="rg-chip shrink-0">5 Core</span>
                            </header>
                            <ul className="flex flex-col gap-3.5">
                                {PERSONAL_SKILLS.map((skill) => (
                                    <li key={skill.title} className="rg-tile flex items-center gap-4">
                                        <span className="rg-icon-box"><Icon name={skill.icon} className="size-4" /></span>
                                        <div>
                                            <h4 className="text-sm font-semibold">{skill.title}</h4>
                                            <p className="text-[13px] leading-5 text-rg-muted">{skill.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    </div>
                </section>

                {/* ============ 4. FEATURED PROJECTS ============ */}
                <section id="projects" aria-labelledby="projects-title" className="rg-section rg-wrap">
                    <div className="portfolio-project-heading">
                        <div className="portfolio-project-title">
                            <SectionTitle id="projects-title" title="Featured Projects" lead="Academic, laboratory, and personal web development projects" />
                        </div>
                        <ProjectAddButton owner="gomez" />
                    </div>
                    {successMessage && <p role="status" className="portfolio-project-message">{successMessage}</p>}
                    {projects.length === 0 ? (
                        <p className="mt-12 rounded-3xl bg-rg-surface p-8 text-center text-rg-muted">
                            No projects yet.
                        </p>
                    ) : (
                        <ul className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {projects.map((project) => (
                                <li key={project.id}>
                                    <ProjectCard project={project} owner="gomez" onOpen={setSelected} />
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* ============ 5. EDUCATION ============ */}
                <section id="education" aria-labelledby="edu-title" className="rg-section rg-wrap">
                    <SectionTitle id="edu-title" title="Education & Academic Journey" lead="Foundational preparation shaping technical problem solving" />
                    <article className="relative mt-12 overflow-hidden rounded-3xl bg-rg-surface p-6 shadow-xl shadow-black/10 sm:p-10 lg:p-12">
                        <div className="pointer-events-none absolute -bottom-24 -right-24 size-96 rounded-full bg-rg-accent/10 blur-3xl" aria-hidden="true" />
                        <div className="relative grid items-center gap-10 lg:grid-cols-12">
                            <div className="flex flex-col gap-6 lg:col-span-8">
                                <p className="flex flex-wrap gap-3 text-xs">
                                    <span className="rounded-full bg-rg-accent/10 px-3.5 py-1.5 font-semibold text-rg-accent">Undergraduate Degree</span>
                                    <span className="rounded-full bg-rg-surface-2 px-3.5 py-1.5 font-medium text-rg-muted">2022 &ndash; Present</span>
                                </p>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-3xl font-semibold leading-tight sm:text-[40px] sm:leading-[3rem]">Bachelor of Science in Information Technology (BSIT)</h3>
                                    <p className="text-lg font-medium text-rg-accent-light">Currently a 3rd Year College Student</p>
                                </div>
                                <p className="text-base leading-7 text-rg-muted sm:text-lg">
                                    My college education helps me develop my knowledge and skills in programming, web development, computer systems, and information technology.
                                </p>
                                <div className="flex flex-col gap-3 pt-2">
                                    <h4 className="flex items-center gap-2 text-sm font-semibold">
                                        <Icon name="cap" className="size-4 text-rg-accent" />
                                        Key Coursework &amp; Academic Exploration:
                                    </h4>
                                    <ul className="flex flex-wrap gap-2.5 text-[13px]">
                                        {COURSEWORK.map((c) => (
                                            <li key={c} className="rounded-xl bg-rg-surface-2 px-3.5 py-1.5">{c}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div className="lg:col-span-4">
                                <div className="mx-auto flex max-w-xs flex-col items-center gap-4 rounded-2xl bg-rg-surface-2 p-6 text-center">
                                    <span className="flex size-20 items-center justify-center rounded-full bg-rg-accent/15 text-rg-accent">
                                        <Icon name="cap" className="size-9" />
                                    </span>
                                    <div>
                                        <p className="text-xl font-semibold">BSIT Program</p>
                                        <p className="text-[13px] text-rg-muted">College of Information Technology</p>
                                    </div>
                                    <dl className="grid w-full grid-cols-3 gap-2 pt-4 text-center">
                                        {[['3rd', 'Year'], ['IT', 'Track'], ['Good', 'Standing']].map(([v, l]) => (
                                            <div key={l}>
                                                <dd className="text-xl font-semibold text-rg-accent-light">{v}</dd>
                                                <dt className="text-xs font-medium text-rg-muted">{l}</dt>
                                            </div>
                                        ))}
                                    </dl>
                                </div>
                            </div>
                        </div>
                    </article>
                </section>

                {/* ============ 6. CONTACT ============ */}
                <section id="contact" aria-labelledby="contact-title" className="rg-section rg-wrap">
                    <h2 id="contact-title" className="rg-h2">Let&rsquo;s Connect!</h2>
                    <p className="mt-2 max-w-2xl text-base leading-7 text-rg-muted sm:text-lg">
                        I am open to learning opportunities, collaboration, and connecting with other people in the field of technology
                    </p>
                    <div className="mt-12 grid gap-8 lg:grid-cols-12">
                        <ul className="flex flex-col gap-4 lg:col-span-5">
                            {[
                                { icon: 'mail', label: 'Email Address', value: 'ugcgomezrobimae@gmail.com', href: 'mailto:ugcgomezrobimae@gmail.com' },
                                { icon: 'facebook', label: 'Facebook Profile', value: 'Robimae Gomez', href: 'https://www.facebook.com/' },
                                { icon: 'pin', label: 'Current Location', value: 'Rosales, Pangasinan, Philippines' },
                            ].map((item) => {
                                const inner = (
                                    <>
                                        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-rg-accent/10 text-rg-accent">
                                            <Icon name={item.icon} />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-xs font-medium text-rg-muted">{item.label}</span>
                                            <span className="block truncate text-sm font-semibold">{item.value}</span>
                                        </span>
                                    </>
                                );
                                const base = 'flex items-center gap-4 rounded-3xl bg-rg-surface p-6 shadow-md shadow-black/10';
                                return (
                                    <li key={item.label}>
                                        {item.href ? (
                                            <a href={item.href} className={`${base} transition hover:bg-rg-surface-2`}>{inner}</a>
                                        ) : (
                                            <div className={base}>{inner}</div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        <div className="rounded-3xl bg-rg-surface p-6 shadow-xl shadow-black/10 sm:p-8 lg:col-span-7">
                            <h3 className="pb-1 text-xl font-semibold">Send a Direct Message</h3>
                            <ContactForm />
                        </div>
                    </div>
                </section>
            </main>

            <ProjectDialog project={selected} onClose={() => setSelected(null)} />
            <Footer />
        </div>
    );
}
