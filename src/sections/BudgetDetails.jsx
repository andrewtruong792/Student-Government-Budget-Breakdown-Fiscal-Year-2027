import "./BudgetDetails.css";
import Section from "../components/Section";
import { useYear } from "../context/YearContext";
import { fy, money, sum } from "../utils/budget";

const dollars = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

function Breakdown({ caption, groups, total }) {
    const difference = total - sum(groups);
    return (
        <div className="card budget-details">
            <table>
                <caption>{caption}</caption>
                <thead>
                    <tr><th scope="col">Budget category</th><th scope="col">Amount</th></tr>
                </thead>
                <tbody>
                    {groups.map(({ name, value }) => (
                        <tr key={name}>
                            <th scope="row">{name}</th>
                            <td>{dollars.format(value)}</td>
                        </tr>
                    ))}
                </tbody>
                <tfoot>
                    {difference !== 0 && (
                        <tr><th scope="row">Difference between listed categories and reported total</th><td>{dollars.format(difference)}</td></tr>
                    )}
                    <tr><th scope="row">Reported total</th><td>{dollars.format(total)}</td></tr>
                </tfoot>
            </table>
        </div>
    );
}

export function Auxiliary() {
    const { year, budget } = useYear();
    const expenses = budget.auxiliary_expenses;
    const summary = budget.operating_expenses.rows.find((row) => row.label === "Auxiliary Enterprises");
    return (
        <Section id="auxiliary" label="Auxiliary services" title="What campus services cost."
            lead="Auxiliary services include housing, parking and recreation.">
            {expenses ? (
                <Breakdown
                    caption={`${fy(year)} budgeted auxiliary expenses by division`}
                    groups={expenses.rows.filter((group) => group.rows.length > 0 || group.total.budgeted_expenses !== 0)
                        .map((group) => ({ name: group.name, value: group.total.budgeted_expenses }))}
                    total={expenses.total.budgeted_expenses}
                />
            ) : (
                <p className="card">
                    {summary && `The ${fy(year)} operating budget lists ${money(summary.value)} for auxiliary enterprises. `}
                    The dataset has no division breakdown for {fy(year)}.
                </p>
            )}
        </Section>
    );
}

export function Tuition() {
    const { year, budget } = useYear();
    const fees = budget.budgeted_tuition_and_student_fees;
    return (
        <Section id="tuition" label="Student tuition / fees" title="Tuition and fees across campus."
            lead="These figures show the university's budgeted tuition and fee revenue before discounts and allowances.">
            <Breakdown
                caption={`${fy(year)} gross tuition and student fees`}
                groups={fees.rows.map((group) => ({ name: group.name, value: group.total }))}
                total={fees.total}
            />
        </Section>
    );
}
