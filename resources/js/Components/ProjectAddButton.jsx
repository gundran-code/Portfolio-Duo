import { Link } from '@inertiajs/react';

export default function ProjectAddButton({ owner }) {
    return (
        <Link href={`/projects/${owner}/create`} className="project-add-button">
            Add projects
            <span aria-hidden="true">+</span>
        </Link>
    );
}
