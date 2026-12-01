// Hero.jsx
import "./Hero.css";
import hero828 from "../assets/hero-828.webp";
import hero1280 from "../assets/hero-1280.webp";
import hero1920 from "../assets/hero-1920.webp";
import CountUp from "../components/CountUp";
import Icon from "../components/Icon";
import { useYear } from "../context/YearContext";
import enrollment from "../data/enrollment.json";
import { fiscalYear, fy, previousYear, totalRevenue } from "../utils/budget";

const enrolledYears = Object.keys(enrollment).filter((y) => enrollment[y].fall);
const latestEnrolled = enrolledYears[enrolledYears.length - 1];

function count(value) {
    return Math.round(value).toLocaleString();
}

export default function Hero() {
    const { year, budget } = useYear();
    const enrollmentYear = enrollment[year]?.fall ? year : latestEnrolled;
    const students = enrollment[enrollmentYear].fall.total.total;
    const stats = [
        { label: "Total revenue", value: <CountUp value={totalRevenue(budget)} /> },
        { label: "Total spending", value: <CountUp value={budget.operating_expenses.total} /> },
        { label: `Fall ${previousYear(enrollmentYear)} enrollment`, value: <CountUp value={students} format={count} /> },
        { label: "Report updated", value: "Jan 2026" },
    ];

    return (
        <section id="top" className="hero">
            <img
                className="hero__bg"
                src={hero1920}
                srcSet={`${hero828} 828w, ${hero1280} 1280w, ${hero1920} 1920w`}
                sizes="100vw"
                alt=""
                fetchPriority="high"
            />
            <div className="section__inner hero__inner">
                <p className="eyebrow hero__badge">Fiscal year {fiscalYear(year)} · Student Government</p>
                <h1>Where every<br />dollar goes.</h1>
                <p className="hero__lead">
                    A plain-language breakdown of UT Dallas's {fy(year)} budget, built by Student Government.
                </p>
                <div className="hero__buttons">
                    <a className="pill pill--yellow" href="#overview">
                        Explore the breakdown <Icon name="arrowDownRight" />
                    </a>
                    <a className="pill pill--outline-dark" href="#revenue">See where it comes from</a>
                </div>
                <div className="hero__stats">
                    {stats.map((s) => (
                        <div key={s.label}>
                            <span className="eyebrow">{s.label}</span>
                            <strong>{s.value}</strong>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
