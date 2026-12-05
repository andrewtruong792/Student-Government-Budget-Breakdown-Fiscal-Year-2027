// Schools.jsx
import "./Schools.css";
import { useRef, useState } from "react";
import Section from "../components/Section";
import CountUp from "../components/CountUp";
import PillToggle from "../components/PillToggle";
import SchoolFinding from "../components/SchoolFinding";
import SchoolsOverall from "../components/SchoolsOverall";
import Track from "../components/Track";
import { getBudget, useYear, years } from "../context/YearContext";
import { fy, percent, percentChange, previousYear, schoolBudgetParts, schoolRows, schools, signedPercent, sum } from "../utils/budget";
import { getSchoolFinding } from "../utils/schoolFindings";

const tabs = [{ id: "overall", label: "Overall" }, ...schools.map((school) => ({ id: school.id, label: school.short }))];

function SchoolView({ school, total, year, headingRef }) {
    const finding = getSchoolFinding(year, school.id, years, getBudget);

    return (
        <div className="school-view">
            <div className="school-view__head">
                <div>
                    <span className="eyebrow school-view__tag">{school.short}</span>
                    <h3 ref={headingRef} tabIndex={-1}>{school.name}</h3>
                </div>
                <div className="school-view__total">
                    <strong><CountUp value={school.value} /></strong>
                    <span>
                        {total > 0 ? percent(school.value, total) : "0.0%"} of the listed instructional budget
                        {school.change !== null && ` · ${signedPercent(school.change)} from ${fy(previousYear(year))}`}
                    </span>
                </div>
            </div>

            {finding && <SchoolFinding key={`${year}-${school.id}`} finding={finding} />}

            <div className="school-view__parts">
                {schoolBudgetParts.map((part) => {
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
    const focusSchoolHeading = useRef(false);

    function openFromRanking(id) {
        focusSchoolHeading.current = true;
        setTab(id);
    }

    function focusHeading(node) {
        if (node && focusSchoolHeading.current) {
            focusSchoolHeading.current = false;
            node.focus({ preventScroll: true });
        }
    }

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
            label="Schools"
            title="Instructional budget by school."
            lead="Includes faculty salaries, department operating costs, and instructional administration. It does not include every expense at each school."
        >
            <div className="card donut-card">
                <div className="donut-toolbar">
                    <PillToggle className="pill-toggle" options={tabs} value={tab} onChange={setTab} />
                    <span><CountUp value={total} /> across schools</span>
                </div>
                {school
                    ? <SchoolView school={school} total={total} year={year} headingRef={focusHeading} />
                    : <SchoolsOverall rows={rows} total={total} year={year} onOpen={openFromRanking} />}
            </div>
        </Section>
    );
}
