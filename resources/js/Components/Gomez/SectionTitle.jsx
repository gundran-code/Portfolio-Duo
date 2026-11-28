/** Section heading + one-line description (used by every section). */
export default function SectionTitle({ id, title, lead }) {
    return (
        <>
            <h2 id={id} className="rg-h2">
                {title}
            </h2>
            {lead && <p className="rg-lead">{lead}</p>}
        </>
    );
}
