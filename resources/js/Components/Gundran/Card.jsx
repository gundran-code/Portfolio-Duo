/** White bordered card used in About / Skills / Education. */
export default function Card({ as: Tag = 'article', className = '', children, ...rest }) {
    return (
        <Tag className={`rounded-2xl border border-cg-line bg-white p-6 ${className}`} {...rest}>
            {children}
        </Tag>
    );
}
