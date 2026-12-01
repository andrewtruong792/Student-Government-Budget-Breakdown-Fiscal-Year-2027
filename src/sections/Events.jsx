// Events.jsx
import "./Events.css";
import Section from "../components/Section";
import Icon from "../components/Icon";

export default function Events() {
    return (
        <Section
            id="events"
            label="Upcoming events"
            title="What's coming up next."
            aside={<a className="pill events-pill" href="https://instagram.com/utdsg">@utdsg</a>}
        >
            <div className="card events-empty">
                <span className="icon-circle events-icon"><Icon name="calendar" size={20} /></span>
                <h3>Find Student Government events</h3>
                <p>Visit @utdsg on Instagram for event flyers, dates and locations.</p>
            </div>
        </Section>
    );
}
