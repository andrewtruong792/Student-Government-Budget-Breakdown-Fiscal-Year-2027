import "./SchoolsOverall.css";
import { fy, money, percent } from "../utils/budget";

export default function SchoolsOverall({ rows, total, year, onOpen }) {
    const ranked = [...rows].sort((a, b) => b.value - a.value);

    return (
        <div className="schools-overall">
            <h3>{fy(year)} instructional budget by school</h3>
            <p>Bars show each school’s share of the combined total. Select a school to see its breakdown.</p>
            <ol className="schools-ranking">
                {ranked.map((row) => {
                    const share = total > 0 ? percent(row.value, total) : "0.0%";
                    return (
                        <li key={row.id}>
                            <button type="button" onClick={() => onOpen(row.id)} className="schools-ranking__row">
                                <span className="schools-ranking__school">
                                    <strong>{row.short}</strong>
                                    <span>{row.name}</span>
                                </span>
                                <span className="track schools-ranking__bar" aria-hidden="true">
                                    <span style={{ width: share, background: "var(--schools-ranking-fill)" }} />
                                </span>
                                <strong>{money(row.value)}</strong>
                                <span className="schools-ranking__share">{share}</span>
                            </button>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
