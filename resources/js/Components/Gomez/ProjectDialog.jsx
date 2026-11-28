import { useEffect, useRef } from 'react';
import Icon from '../Icon';
import { formatDate, initials } from '../../lib/format';

/** Modal with the full details of a project (native <dialog>, so Esc and focus handling come for free). */
export default function ProjectDialog({ project, onClose }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (project && !dialog.open) dialog.showModal();
        if (!project && dialog.open) dialog.close();
    }, [project]);

    return (
        <dialog
            ref={ref}
            aria-labelledby="dlg-title"
            onClose={onClose}
            onClick={(e) => e.target === ref.current && onClose()}
            className="m-auto w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-3xl bg-rg-surface p-0 text-rg-ink shadow-2xl backdrop:bg-black/70"
        >
            {project && (
                <>
                    <div className="relative">
                        {project.image_url ? (
                            <img src={project.image_url} alt="" className="h-48 w-full object-cover" />
                        ) : (
                            <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-rg-surface-3 to-rg-surface-4 font-mono text-5xl text-rg-accent-light/70">
                                {initials(project.title)}
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="absolute right-3 top-3 rounded-full bg-rg-deep/80 p-2 text-rg-ink hover:bg-rg-deep"
                            aria-label="Close project details"
                        >
                            <Icon name="close" className="size-5" />
                        </button>
                    </div>
                    <div className="flex flex-col gap-4 p-6">
                        <p className="font-mono text-[13px] text-rg-accent-light">
                            {project.category ? `${project.category} · ` : ''}{formatDate(project.date_completed)}
                        </p>
                        <h2 id="dlg-title" className="text-2xl font-semibold leading-8">
                            {project.title}
                        </h2>
                        {project.description && <p className="text-sm leading-6 text-rg-muted">{project.description}</p>}
                        <div>
                            <p className="rg-label">Tools used</p>
                            <ul className="mt-2 flex flex-wrap gap-2">
                                {project.tech_list.map((tool) => (
                                    <li key={tool} className="rg-chip">
                                        {tool}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {(project.project_url || project.repo_url) && (
                            <div className="flex flex-wrap gap-3 pt-1">
                                {project.project_url && (
                                    <a href={project.project_url} target="_blank" rel="noreferrer" className="rg-btn rg-btn-primary !py-2">
                                        Live Demo <Icon name="external" className="size-4" />
                                    </a>
                                )}
                                {project.repo_url && (
                                    <a href={project.repo_url} target="_blank" rel="noreferrer" className="rg-btn rg-btn-ghost !py-2">
                                        <Icon name="github" className="size-4" /> Repository
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </>
            )}
        </dialog>
    );
}
