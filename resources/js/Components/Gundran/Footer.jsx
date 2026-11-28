import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="border-t border-cg-line bg-cg-tint px-4 py-10 text-center sm:px-6">
            <p className="text-lg font-extrabold">
                Czarina <span className="text-cg-primary">Gundran</span>
            </p>
            <p className="mt-1 text-sm text-cg-muted">BSIT Student</p>
            <p className="mt-4 text-sm">
                <Link href="/gomez" className="font-bold text-cg-primary underline underline-offset-4">
                    Switch to Gomez »
                </Link>
            </p>
            <p className="mt-6 text-sm text-cg-muted">&copy; {new Date().getFullYear()} Czarina Gundran.</p>
            <a href="#home" className="mt-3 inline-block text-sm font-bold text-cg-primary underline underline-offset-4">
                Back to top
            </a>
        </footer>
    );
}
