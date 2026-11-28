import { Link, router } from '@inertiajs/react';
import Icon from '../Icon';
import { formatMonthYear, initials } from '../../lib/format';

/** One project from the database, shown in the public "Projects" section. */
export default function ProjectCard({ project, owner }) {
    const deleteProject = () => {
        if (!window.confirm(`Delete "${project.title}"? This cannot be undone.`)) return;
        router.delete(`/projects/${owner}/${project.id}`);
    };

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-cg-line bg-white">
            <div className="relative h-44 bg-cg-tint">
                {project.image_url ? (
                    <img src={project.image_url} alt={`Cover of ${project.title}`} className="size-full object-cover" loading="lazy" />
                ) : (
                    <div className="flex size-full items-center justify-center bg-gradient-to-br from-cg-tint to-cg-mist text-4xl font-extrabold text-cg-primary/60">
                        {initials(project.title)}
                    </div>
                )}
                {project.category && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-cg-primary shadow-sm">
                        {project.category}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-6">
                <div>
                    <p className="text-xs font-semibold text-cg-muted">{formatMonthYear(project.date_completed)}</p>
                    <h3 className="mt-1 text-xl font-extrabold">{project.title}</h3>
                    {project.description && <p className="mt-3 text-sm leading-relaxed text-cg-muted">{project.description}</p>}
                </div>

                <ul className="flex flex-wrap gap-2">
                    {project.tech_list.map((tool) => (
                        <li key={tool} className="rounded-lg bg-cg-tint px-2.5 py-1 text-xs font-medium">
                            {tool}
                        </li>
                    ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-cg-line pt-4 text-sm font-bold">
                    <div className="flex items-center gap-3">
                        <Link href={`/projects/${owner}/${project.id}/edit`} className="inline-flex items-center gap-1.5 text-cg-primary underline-offset-4 hover:underline">
                            Edit project
                        </Link>
                        <button
                            type="button"
                            onClick={deleteProject}
                            className="inline-flex items-center gap-1.5 text-red-600 underline-offset-4 hover:underline"
                            aria-label={`Delete ${project.title}`}
                        >
                            <Icon name="trash" className="size-4" />
                            Delete
                        </button>
                    </div>
                    {(project.project_url || project.repo_url) && (
                        <div className="flex flex-wrap gap-4">
                            {project.project_url && (
                                <a href={project.project_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                                    Live demo <Icon name="external" className="size-4" />
                                </a>
                            )}
                            {project.repo_url && (
                                <a href={project.repo_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                                    <Icon name="github" className="size-4" /> Repository
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}
