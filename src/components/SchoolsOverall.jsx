// SchoolsOverall.jsx
import "./SchoolsOverall.css";
import { useEffect, useState } from "react";
import Donut from "./Donut";
import CountUp from "./CountUp";
import Track from "./Track";
import { colorAt, percent, signedPercent } from "../utils/budget";

export default function SchoolsOverall({ rows, total, year, onOpen }) {
    const [hovered, setHovered] = useState(null);

    useEffect(() => {
        setHovered(null);
    }, [year]);

    const ranked = [...rows].sort((a, b) => b.value - a.value);
    const active = rows.find((row) => row.id === hovered) ?? ranked[0];

    return (
        <div className="donut-body">
            <div className="donut-area">
                <Donut
                    rows={rows}
                    active={rows.indexOf(active)}
                    ringKey={year}
                    label={active.short}
                    value={<CountUp value={active.value} />}
                    caption={`${percent(active.value, total)} of schools`}
                />
            </div>
            <ul className="legend-list donut-list">
                {ranked.map((row) => {
                    const color = colorAt(rows.indexOf(row));
                    const share = percent(row.value, total);
                    return (
                        <li
                            key={row.id}
                            className={row === active ? "is-active" : ""}
                            onMouseEnter={() => setHovered(row.id)}
                            onClick={() => onOpen(row.id)}
                        >
                            <div className="legend-row">
                                <span className="dot" style={{ background: color }} />
                                <span className="legend-row__label">
                                    {row.short}
                                    <span className="schools-list__name">{row.name}</span>
                                </span>
                                <strong><CountUp value={row.value} /></strong>
                                <span className="schools-list__change">{signedPercent(row.change)}</span>
                            </div>
                            <Track width={share} color={color} />
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
