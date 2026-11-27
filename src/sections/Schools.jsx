// Schools.jsx
import "./Schools.css";
import { useState } from "react";
import Section from "../components/Section";
import CountUp from "../components/CountUp";
import PillToggle from "../components/PillToggle";
import SchoolsOverall from "../components/SchoolsOverall";
import Track from "../components/Track";
import { getBudget, useYear, years } from "../context/YearContext";
import { fy, percent, percentChange, previousYear, schoolRows, schools, signedPercent, sum } from "../utils/budget";

const parts = [
    { key: "faculty", label: "Faculty salaries" },
    { key: "operating", label: "Department operating costs" },
    { key: "admin", label: "Instructional administration" },
];

const tabs = [{ id: "overall", label: "Overall" }, ...schools.map((school) => ({ id: school.id, label: school.short }))];

function SchoolView({ school, total, year }) {
    return (
        <div className="school-view">
            <div className="school-view__head">
                <div>
                    <span className="eyebrow school-view__tag">{school.short}</span>
                    <h3>{school.name}</h3>
                </div>
                <div className="school-view__total">
                    <strong><CountUp value={school.value} /></strong>
                    <span>
                        {percent(school.value, total)} of school spending
                        {school.change !== null && ` · ${signedPercent(school.change)} from ${fy(previousYear(year))}`}
                    </span>
                </div>
            </div>

            <div className="school-view__parts">
                {parts.map((part) => {
                    const share = percent(school[part.key], school.value);
                    return (
                        <div key={part.key} className="school-view__part">
                            <div className="legend-row">
                                <span className="legend-row__label">{part.label}</span>
                                <strong><CountUp value={school[part.key]} /></strong>
                            </div>
                            <Track width={share} color="var(--accent)" />
                            <span className="school-view__share">{share}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function Schools() {
    const { year, budget } = useYear();
    const [tab, setTab] = useState("overall");

    const lastYear = previousYear(year);
    const previous = years.includes(lastYear) ? schoolRows(getBudget(lastYear)) : null;
    const rows = schoolRows(budget).map((row, i) => ({
        ...row,
        change: previous ? percentChange(previous[i].value, row.value) : null,
    }));
    const total = sum(rows);
    const school = rows.find((row) => row.id === tab);

    return (
        <Section
            id="schools"
            number="06"
            label="Schools"
            title="Spending by school."
        >
            <div className="card donut-card">
                <div className="donut-toolbar">
                    <PillToggle className="pill-toggle" options={tabs} value={tab} onChange={setTab} />
                    <span><CountUp value={total} /> across schools</span>
                </div>
                {school
                    ? <SchoolView school={school} total={total} year={year} />
                    : <SchoolsOverall rows={rows} total={total} year={year} onOpen={setTab} />}
            </div>
        </Section>
    );
}
