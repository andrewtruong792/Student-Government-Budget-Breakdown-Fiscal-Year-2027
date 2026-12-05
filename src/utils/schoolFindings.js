import { fy, money, schoolRows } from "./budget";

// Each report can choose its own schools, chart forms, and comparison years.
const findingsByYear = {
    2027: {
        jsom: {
            title: "JSOM’s instructional budget fell after FY24",
            type: "stacked",
            from: 2024,
            describe: (rows) =>
                `The total fell from ${money(rows[0].value)} in FY24 to ${money(rows.at(-1).value)} in FY27, driven mostly by lower budgeted faculty salaries.`,
        },
        ecs: {
            title: "ECS stayed first despite the largest dollar drop",
            type: "bar",
            from: 2026,
            describe: ([first, last]) =>
                `ECS still had the largest listed instructional budget in FY27, even as its total fell from ${money(first.value)} to ${money(last.value)}.`,
        },
        nsm: {
            title: "NSM’s multi-year climb slowed in FY27",
            type: "line",
            from: 2022,
            describe: (rows) =>
                `The budget rose from ${money(rows[0].value)} in FY22 to ${money(rows.at(-2).value)} in FY26, then eased to ${money(rows.at(-1).value)} in FY27.`,
        },
        bbs: {
            title: "BBS’s instructional budget nearly doubled",
            type: "bar",
            from: 2022,
            highlight: "2023",
            describe: (rows) =>
                `The budget went from ${money(rows[0].value)} in FY22 to ${money(rows.at(-1).value)} in FY27, with the biggest one-year jump in ${fy(rows[1].year)}.`,
        },
    },
};

export function getSchoolFinding(year, schoolId, years, getBudget) {
    const finding = findingsByYear[year]?.[schoolId];
    if (!finding) return null;

    const rows = [];
    for (let fiscalYear = finding.from; fiscalYear <= Number(year); fiscalYear++) {
        const key = String(fiscalYear);
        if (!years.includes(key)) return null;
        const budget = getBudget(key);
        if (!budget.salaries_doe_and_instructional_admin) return null;
        const row = schoolRows(budget).find((school) => school.id === schoolId);
        rows.push({ ...row, year: key });
    }
    return { ...finding, rows, description: finding.describe(rows) };
}
