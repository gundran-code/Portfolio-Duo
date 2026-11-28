import { Link, router } from '@inertiajs/react';
import Icon from '../Icon';
import { formatMonthYear, initials } from '../../lib/format';

/** One project from the database, shown in the public "Featured Projects" grid. */
export default function ProjectCard({ project, owner, onOpen }) {
    const deleteProject = () => {
        if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
        router.delete(`/projects/${owner}/${project.id}`);
    };

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-rg-surface shadow-lg shadow-black/10">
            <div className="relative h-52 bg-rg-surface-4">
                {project.image_url ? (
                    <img
                        src={project.image_url}
                        alt={`Cover of ${project.title}`}
                        className="size-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-rg-surface-3 to-rg-surface-4 font-mono text-4xl text-rg-accent-light/70">
                        {initials(project.title)}
                    </div>
                )}
                {project.category && (
                    <span className="absolute right-4 top-4 rounded-full bg-rg-deep/80 px-3 py-1 font-mono text-[13px] text-rg-accent-light backdrop-blur">
                        {project.category}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col gap-6 p-6">
                <div className="flex flex-col gap-3">
                    <p className="text-xs font-medium text-rg-muted">{formatMonthYear(project.date_completed)}</p>
                    <p className="flex flex-wrap gap-2">
                        {project.tech_list.map((tool) => (
                            <span key={tool} className="rg-chip">
                                {tool}
                            </span>
                        ))}
                    </p>
                    <h3 className="text-xl font-semibold leading-7">{project.title}</h3>
                    {project.description && <p className="line-clamp-4 text-[13px] leading-5 text-rg-muted">{project.description}</p>}
                </div>

                <div className="mt-auto flex items-center justify-between pt-2">
                    <button
                        type="button"
                        onClick={() => onOpen(project)}
                        className="inline-flex items-center gap-1.5 rounded text-sm font-semibold text-rg-accent-light hover:underline"
                    >
                        View Details <Icon name="arrow" className="size-3" />
                    </button>
                    <span className="flex items-center gap-1">
                        <Link
                            href={`/projects/${owner}/${project.id}/edit`}
                            className="rounded-lg px-2 py-1 text-sm font-semibold text-rg-accent-light hover:bg-rg-surface-3"
                            aria-label={`Edit ${project.title}`}
                        >
                            Edit
                        </Link>
                        <button
                            type="button"
                            onClick={deleteProject}
                            className="rounded-lg p-2 text-red-400 hover:bg-rg-surface-3 hover:text-red-300"
                            aria-label={`Delete ${project.title}`}
                        >
                            <Icon name="trash" className="size-5" />
                        </button>
                        {project.project_url && (
                            <a
                                href={project.project_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg p-2 text-rg-muted hover:text-rg-accent-light"
                                aria-label={`${project.title} live demo (opens in a new tab)`}
                            >
                                <Icon name="external" className="size-5" />
                            </a>
                        )}
                        {project.repo_url && (
                            <a
                                href={project.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg p-2 text-rg-muted hover:text-rg-accent-light"
                                aria-label={`${project.title} on GitHub (opens in a new tab)`}
                            >
                                <Icon name="github" className="size-5" />
                            </a>
                        )}
                    </span>
                </div>
            </div>
        </article>
    );
}
