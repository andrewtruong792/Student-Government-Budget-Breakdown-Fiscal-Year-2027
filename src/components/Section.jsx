// Section.jsx
import useReveal from "../utils/useReveal";

export default function Section({ id, number, label, title, lead, tone, aside, children }) {
    const labelRef = useReveal();
    const titleRef = useReveal();
    const leadRef = useReveal();
    
    return (
        <section id={id} className={tone ? `section section--${tone}` : "section"}>
            <div className="section__inner">
                <div className="section__head">
                    <div>
                        <p ref={labelRef} className="reveal eyebrow section__label"><span>{number}</span>{label}</p>
                        <h2 ref={titleRef} className="reveal section__title">{title}</h2>
                        {lead && <p ref={leadRef} className="reveal section__lead">{lead}</p>}
                    </div>
                    {aside}
                </div>
                {children}
            </div>
        </section>
    );
}
