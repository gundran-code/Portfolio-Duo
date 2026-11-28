import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Icon from './Icon';

/**
 * Shows the "success" message that Laravel put in the session (->with('success', '...')).
 * It reaches React through the shared props set in HandleInertiaRequests::share().
 */
export default function FlashMessage({ className = '' }) {
    const message = usePage().props.flash?.success;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (!message) return;
        setVisible(true);
        const timer = setTimeout(() => setVisible(false), 5000);
        return () => clearTimeout(timer);
    }, [message]);

    if (!message || !visible) return null;

    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200 ${className}`}
        >
            <Icon name="check" className="mt-0.5 size-5 shrink-0 text-emerald-300" />
            <p className="flex-1">{message}</p>
            <button type="button" onClick={() => setVisible(false)} aria-label="Dismiss message" className="text-emerald-300 hover:text-white">
                <Icon name="close" className="size-4" />
            </button>
        </div>
    );
}
