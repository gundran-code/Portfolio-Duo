/** "2025-06-20" -> "Jun 2025" (never shifts the day because of time zones). */
export function formatMonthYear(value) {
    if (!value) return '';
    const [y, m] = String(value).slice(0, 10).split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

/** "2025-06-20" -> "Jun 20, 2025" */
export function formatDate(value) {
    if (!value) return '';
    const [y, m, d] = String(value).slice(0, 10).split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

/** First letters of a title, used when a project has no cover image. */
export function initials(text = '') {
    return text
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
