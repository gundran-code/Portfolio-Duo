import { useEffect, useRef } from 'react';
import Icon from './Icon';

/** "Are you sure?" modal shown before a record is deleted. */
export default function ConfirmDialog({ open, title, message, confirmLabel = 'Delete', processing = false, onConfirm, onCancel }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            onClose={onCancel}
            onClick={(e) => e.target === ref.current && onCancel()}
            aria-labelledby="confirm-title"
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-white/10 bg-duo-panel p-0 text-white shadow-2xl backdrop:bg-black/70"
        >
            <div className="p-6">
                <div className="flex items-start gap-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-500/15 text-red-300">
                        <Icon name="warn" className="size-5" />
                    </span>
                    <div>
                        <h2 id="confirm-title" className="text-lg font-semibold">{title}</h2>
                        <p className="mt-2 text-sm text-duo-slate">{message}</p>
                    </div>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                    <button type="button" onClick={onCancel} className="duo-btn duo-btn-ghost">Cancel</button>
                    <button type="button" onClick={onConfirm} disabled={processing} className="duo-btn duo-btn-danger">
                        {processing ? 'Deleting...' : confirmLabel}
                    </button>
                </div>
            </div>
        </dialog>
    );
}
