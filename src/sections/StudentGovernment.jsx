import Section from "../components/Section";
import { useYear } from "../context/YearContext";
import { fy } from "../utils/budget";

export default function StudentGovernment() {
    const { year } = useYear();
    return (
        <Section
            id="sg"
            label="Student Government"
            title="Student Government funding."
            lead={`This report has no verified breakdown of Student Government allocations for ${fy(year)}.`}
            aside={
                <a className="pill" href="https://studentaffairs.utdallas.edu/studentfee/">
                    Student Fee Advisory Committee records
                </a>
            }
        />
    );
}
