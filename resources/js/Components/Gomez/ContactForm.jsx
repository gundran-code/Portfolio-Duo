import { useState } from 'react';
import Icon from '../Icon';
import { EMAIL_RE } from '../../lib/format';

const RULES = {
    name: (v) => (v.length < 2 ? 'Please enter your name (at least 2 characters).' : ''),
    email: (v) => (!v ? 'Please enter your email.' : !EMAIL_RE.test(v) ? 'Please enter a valid email, like name@example.com.' : ''),
    subject: (v) => (v.length < 3 ? 'Please add a short subject.' : ''),
    message: (v) => (v.length < 10 ? 'Your message should be at least 10 characters.' : ''),
};

const EMPTY = { name: '', email: '', subject: '', message: '' };

/** Front-end only contact form (same behaviour as the original portfolio: nothing is sent). */
export default function ContactForm() {
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('');

    const check = (name, value = values[name]) => {
        const msg = RULES[name](value.trim());
        setErrors((e) => ({ ...e, [name]: msg }));
        return !msg;
    };

    const onChange = (e) => {
        const { name, value } = e.target;
        setValues((v) => ({ ...v, [name]: value }));
        if (errors[name]) check(name, value);
    };

    const onSubmit = (e) => {
        e.preventDefault();
        setStatus('');
        const results = Object.keys(RULES).map((n) => check(n));
        if (results.every(Boolean)) {
            const first = values.name.trim().split(' ')[0];
            setStatus(`Thank you, ${first}! Your message was validated successfully (demo form: nothing is sent).`);
            setValues(EMPTY);
            setErrors({});
        } else {
            const firstBad = Object.keys(RULES).find((n) => RULES[n](values[n].trim()));
            document.getElementById(firstBad)?.focus();
        }
    };

    const field = (name, label, props = {}, Tag = 'input') => (
        <div>
            <label htmlFor={name} className="rg-label">
                {label}
            </label>
            <Tag
                id={name}
                name={name}
                value={values[name]}
                onChange={onChange}
                onBlur={() => check(name)}
                aria-invalid={errors[name] ? 'true' : 'false'}
                aria-describedby={`${name}-err`}
                className={`rg-field ${Tag === 'textarea' ? 'resize-y' : ''}`}
                {...props}
            />
            <p id={`${name}-err`} className="rg-err">
                {errors[name]}
            </p>
        </div>
    );

    return (
        <form noValidate onSubmit={onSubmit} className="mt-4 flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
                {field('name', 'Your Name', { type: 'text', autoComplete: 'name', placeholder: 'Juan Dela Cruz' })}
                {field('email', 'Your Email', { type: 'email', autoComplete: 'email', placeholder: 'juandelacruz@example.com' })}
            </div>
            {field('subject', 'Subject', { type: 'text', placeholder: 'Academic Collaboration / Inquiry' })}
            {field('message', 'Message', { rows: 5, placeholder: 'Write your message or inquiry here...' }, 'textarea')}
            <button type="submit" className="rg-btn rg-btn-primary w-full !py-3.5">
                Send Message <Icon name="arrow" className="size-3.5" />
            </button>
            <p role="status" className="min-h-5 text-sm font-medium text-rg-accent-light">
                {status}
            </p>
        </form>
    );
}
