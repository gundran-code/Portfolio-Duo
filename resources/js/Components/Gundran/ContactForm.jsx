import { useState } from 'react';
import { EMAIL_RE } from '../../lib/format';

const RULES = {
    name: { test: (v) => v.trim().length >= 2, message: 'Please enter your name.' },
    email: { test: (v) => EMAIL_RE.test(v.trim()), message: 'Please enter a valid email address.' },
    subject: { test: (v) => v.trim() !== '', message: 'Please choose a subject.' },
    message: { test: (v) => v.trim().length >= 10, message: 'Please write a short message.' },
};
const EMPTY = { name: '', email: '', subject: '', message: '' };
const INPUT = 'mt-1 w-full rounded-lg border border-cg-ink/40 bg-white px-4 py-2.5 aria-[invalid=true]:border-red-500';

/** Front-end only contact form (same behaviour as the original portfolio: nothing is sent). */
export default function ContactForm() {
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState({ text: '', ok: false });

    const check = (name, value = values[name]) => {
        const valid = RULES[name].test(value);
        setErrors((e) => ({ ...e, [name]: valid ? '' : RULES[name].message }));
        return valid;
    };

    const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

    const onSubmit = (e) => {
        e.preventDefault();
        const results = Object.keys(RULES).map((n) => check(n));
        if (results.every(Boolean)) {
            setStatus({ text: 'Thanks! Your message has been validated.', ok: true });
            setValues(EMPTY);
            setErrors({});
        } else {
            setStatus({ text: 'Please fix the highlighted fields.', ok: false });
            const firstBad = Object.keys(RULES).find((n) => !RULES[n].test(values[n]));
            document.getElementById(firstBad)?.focus();
        }
    };

    const wrap = (name, label, control, extra = '') => (
        <div className={extra}>
            <label htmlFor={name} className="block text-sm font-bold">{label}</label>
            {control}
            <p id={`${name}-error`} className="mt-1 min-h-6 text-sm font-bold text-red-600">{errors[name]}</p>
        </div>
    );

    const common = (name) => ({
        id: name,
        name,
        value: values[name],
        onChange,
        onBlur: () => check(name),
        'aria-invalid': errors[name] ? 'true' : 'false',
        'aria-describedby': `${name}-error`,
        className: INPUT,
    });

    return (
        <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-2xl bg-white p-6 text-left text-cg-ink shadow-xl sm:grid-cols-2 sm:p-8">
            {wrap('name', 'Your name', <input type="text" autoComplete="name" {...common('name')} />)}
            {wrap('email', 'Your email', <input type="email" autoComplete="email" {...common('email')} />)}
            {wrap(
                'subject',
                'Subject',
                <select {...common('subject')}>
                    <option value="">Choose one</option>
                    <option>Internship</option>
                    <option>Project</option>
                    <option>Just saying hi</option>
                </select>,
                'sm:col-span-2',
            )}
            {wrap('message', 'Your message', <textarea rows={5} {...common('message')} />, 'sm:col-span-2')}
            <div className="sm:col-span-2">
                <button type="submit" className="w-full rounded-lg bg-cg-primary px-6 py-3.5 font-bold text-white hover:opacity-90">
                    Send a message
                </button>
                <p role="status" className={`mt-4 font-bold ${status.ok ? 'text-emerald-600' : 'text-red-600'}`}>
                    {status.text}
                </p>
            </div>
        </form>
    );
}
