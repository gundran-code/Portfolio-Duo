import { useInView } from '../../lib/hooks';

const TONES = {
    accent: 'bg-rg-accent',
    light: 'bg-rg-accent-light',
    deep: 'bg-rg-accent-deep',
};

/** Skill name + a bar that fills when it scrolls into view. */
export default function SkillBar({ name, detail, levelLabel, value, tone = 'accent' }) {
    const [ref, inView] = useInView(0.4);

    return (
        <li>
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p>
                    <span className="text-lg font-semibold">{name}</span>{' '}
                    <span className="text-[13px] text-rg-muted">({detail})</span>
                </p>
                <span className="font-mono text-[13px] text-rg-accent-light">{levelLabel}</span>
            </div>
            <div
                ref={ref}
                className="rg-bar mt-2"
                role="meter"
                aria-label={`${name} self-rated level`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={value}
            >
                <div className={`rg-bar-fill ${TONES[tone]}`} style={{ width: inView ? `${value}%` : '0%' }} />
            </div>
        </li>
    );
}
