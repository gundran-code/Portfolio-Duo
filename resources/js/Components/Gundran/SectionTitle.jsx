export default function SectionTitle({ id, title, lead }) {
    return (
        <>
            <h2 id={id} className="text-3xl font-extrabold sm:text-4xl">
                {title}
            </h2>
            {lead && <p className="mt-3 max-w-xl text-lg text-cg-muted">{lead}</p>}
        </>
    );
}
