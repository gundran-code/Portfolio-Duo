import { useForm } from '@inertiajs/react';
import FlashMessage from '../FlashMessage';
import Icon from '../Icon';

const TARGETS = [
    { value: 'gundran', title: 'Gundran Solo', text: 'UI/UX & Front-end', box: 'border-duo-purple/40 bg-duo-purple/5', dot: 'bg-duo-purple' },
    { value: 'both', title: 'Gundran + Gomez', text: 'Both of us', box: 'border-white bg-white/20', dot: 'bg-gradient-to-r from-duo-cyan to-duo-purple' },
    { value: 'gomez', title: 'Gomez Solo', text: 'Web & Mobile Dev', box: 'border-duo-cyan/40 bg-duo-cyan/5', dot: 'bg-duo-cyan' },
];

/** "Commission Duo" form. Validation is done by Laravel (ContactController@store); errors come back in `errors`. */
export default function DuoContact() {
    const { data, setData, post, processing, errors, reset } = useForm({
        target: 'both',
        name: '',
        email: '',
        message: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset('name', 'email', 'message'),
        });
    };

    const field = (name, label, control) => (
        <div>
            <label htmlFor={name} className="duo-label">{label}</label>
            <div className="mt-1">{control}</div>
            {errors[name] && <p className="duo-error">{errors[name]}</p>}
        </div>
    );

    const bind = (name) => ({
        id: name,
        name,
        value: data[name],
        onChange: (e) => setData(name, e.target.value),
        'aria-invalid': errors[name] ? 'true' : 'false',
        className: 'duo-input',
    });

    return (
        <section id="contact" aria-labelledby="contact-title" className="px-6 py-20">
            <div className="mx-auto max-w-[896px] rounded-3xl border border-white/10 bg-duo-panel/70 p-6 backdrop-blur-xl sm:p-12">
                <div className="text-center">
                    <p className="font-mono text-xs uppercase tracking-[0.1em] text-duo-slate">Direct route</p>
                    <h2 id="contact-title" className="mt-2 font-display text-4xl font-medium">Contact the Duo</h2>
                    <p className="mt-2 text-sm text-duo-slate">Choose whether to reach out to Gundran, Gomez, or both of us.</p>
                </div>

                <form onSubmit={submit} noValidate className="mt-10 flex flex-col gap-6">
                    <FlashMessage />

                    <fieldset>
                        <legend className="sr-only">Who do you want to contact?</legend>
                        <div className="grid gap-3 sm:grid-cols-3">
                            {TARGETS.map((t) => (
                                <label
                                    key={t.value}
                                    className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-4 text-center transition ${t.box} ${
                                        data.target === t.value ? 'ring-2 ring-white/70' : 'opacity-70 hover:opacity-100'
                                    }`}
                                >
                                    <input type="radio" name="target" value={t.value} checked={data.target === t.value} onChange={() => setData('target', t.value)} className="sr-only" />
                                    <span className={`mb-1 size-3 rounded-full ${t.dot}`} />
                                    <span className="font-mono text-xs font-bold uppercase">{t.title}</span>
                                    <span className="text-[11px] text-duo-slate">{t.text}</span>
                                </label>
                            ))}
                        </div>
                        {errors.target && <p className="duo-error text-center">{errors.target}</p>}
                    </fieldset>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {field('name', 'Your name', <input type="text" autoComplete="name" placeholder="Juan Dela Cruz" {...bind('name')} />)}
                        {field('email', 'Your email', <input type="email" autoComplete="email" placeholder="juan@example.com" {...bind('email')} />)}
                    </div>
                    {field('message', 'Message', <textarea rows={4} placeholder="Tell us about your project or opportunity..." {...bind('message')} />)}

                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-duo-cyan via-purple-600 to-duo-purple py-3.5 text-sm font-bold uppercase tracking-[0.05em] shadow-lg transition hover:brightness-110 disabled:opacity-60"
                    >
                        <Icon name="send" className="size-4" />
                        {processing ? 'Sending...' : 'Send message'}
                    </button>
                </form>
            </div>
        </section>
    );
}
