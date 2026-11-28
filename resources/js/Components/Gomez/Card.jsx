/** Rounded surface used all over the page. */
export default function Card({ as: Tag = 'article', className = '', children, ...rest }) {
    return (
        <Tag className={`rg-card ${className}`} {...rest}>
            {children}
        </Tag>
    );
}
