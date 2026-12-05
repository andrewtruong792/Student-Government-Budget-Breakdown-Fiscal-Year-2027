import "./SchoolFinding.css";
import { useId, useState } from "react";
import { fy, schoolBudgetParts } from "../utils/budget";

const exactMoney = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

const axisMoney = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
});

function budgetTicks(max) {
    if (max <= 0) return [0, 1];
    const target = max / 5;
    const scale = 10 ** Math.floor(Math.log10(target));
    const step = [1, 2, 2.5, 5, 10].find((unit) => unit * scale >= target) * scale;
    return Array.from({ length: Math.ceil(max / step) + 1 }, (_, index) => index * step);
}

function plotCenter(index, count) {
    return (100 * (index + 0.5)) / count;
}

export default function SchoolFinding({ finding }) {
    const id = useId();
    const [hoverIndex, setHoverIndex] = useState(null);
    const [focusIndex, setFocusIndex] = useState(null);
    const { description, highlight, rows, title, type } = finding;
    const stacked = type === "stacked";
    const line = type === "line";
    const activeIndex = hoverIndex ?? focusIndex;
    const activeRow = rows[activeIndex];
    const ticks = budgetTicks(Math.max(...rows.map((row) => row.value)));
    const max = ticks.at(-1);
    const activeX = plotCenter(activeIndex, rows.length);
    const y = (value) => (100 * value) / max;

    return (
        <figure className="school-finding" aria-labelledby={id}>
            <figcaption>
                <h4 id={id}>{title}</h4>
                <p>{description}</p>
            </figcaption>

            {stacked && (
                <ul className="school-chart__legend" aria-label="Budget categories">
                    {schoolBudgetParts.map(({ key, label }) => (
                        <li key={key}><span className={`school-chart__fill--${key}`} />{label}</li>
                    ))}
                </ul>
            )}

            <div className="school-chart" style={{ "--columns": rows.length }}>
                <div className="school-chart__plot" onPointerLeave={() => setHoverIndex(null)}>
                    {ticks.map((tick) => (
                        <div key={tick} className="school-chart__tick" style={{ bottom: `${y(tick)}%` }} aria-hidden="true">
                            <span>{axisMoney.format(tick)}</span>
                        </div>
                    ))}
                    {line && (
                        <svg className="school-chart__line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                            <polyline vectorEffect="non-scaling-stroke"
                                points={rows.map((row, i) => `${plotCenter(i, rows.length)},${100 - y(row.value)}`).join(" ")} />
                        </svg>
                    )}
                    {line && activeRow && (
                        <div className="school-chart__crosshair" style={{ left: `${activeX}%` }} aria-hidden="true" />
                    )}

                    <div className="school-chart__columns">
                        {rows.map((row, i) => {
                            const height = `${y(row.value)}%`;
                            const label = `${fy(row.year)}: ${exactMoney.format(row.value)} total` + (stacked
                                ? `; ${schoolBudgetParts.map((part) => `${part.label}: ${exactMoney.format(row[part.key])}`).join("; ")}`
                                : "");
                            return (
                                <button key={row.year} type="button"
                                    className="school-chart__hit"
                                    data-active={activeIndex === i || undefined}
                                    data-muted={Boolean(highlight && row.year !== highlight) || undefined}
                                    aria-label={label}
                                    onPointerEnter={() => setHoverIndex(i)}
                                    onFocus={() => setFocusIndex(i)}
                                    onBlur={() => setFocusIndex(null)}
                                    onClick={(event) => event.currentTarget.focus()}
                                >
                                    {line ? <span className="school-chart__dot" style={{ bottom: height }} aria-hidden="true" />
                                        : <span className="school-chart__bar" style={{ height }} aria-hidden="true">
                                            {stacked && schoolBudgetParts.filter(({ key }) => row[key] > 0).map(({ key }) => (
                                                <span key={key} className={`school-chart__fill--${key}`} style={{ flexGrow: row[key] }} />
                                            ))}
                                        </span>}
                                </button>
                            );
                        })}
                    </div>
                    {activeRow && (
                        <div className="school-chart__tooltip" style={{ "--active-x": `${activeX}%` }} aria-hidden="true">
                            <strong>{fy(activeRow.year)}: {exactMoney.format(activeRow.value)}</strong>
                            {stacked && schoolBudgetParts.map(({ key, label }) => (
                                <div key={key}>{label}: {exactMoney.format(activeRow[key])}</div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="school-chart__labels" aria-hidden="true">
                    {rows.map(({ year }) => (
                        <span key={year} className={year === highlight ? "school-chart__year--highlight" : undefined}>
                            <span className="school-chart__fy">FY</span>{year.slice(-2)}
                        </span>
                    ))}
                </div>
            </div>

            <details className="school-finding__data">
                <summary>View chart data</summary>
                <div className="school-finding__table">
                    <table aria-label={`Data for ${title}`}>
                        <thead>
                            <tr>
                                <th scope="col">Year</th>
                                {stacked && schoolBudgetParts.map(({ key, label }) => <th key={key} scope="col">{label}</th>)}
                                <th scope="col">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => (
                                <tr key={row.year}>
                                    <th scope="row">{fy(row.year)}</th>
                                    {stacked && schoolBudgetParts.map(({ key }) => <td key={key}>{exactMoney.format(row[key])}</td>)}
                                    <td>{exactMoney.format(row.value)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </details>
        </figure>
    );
}
