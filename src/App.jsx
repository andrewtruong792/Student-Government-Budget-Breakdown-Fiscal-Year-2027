// App.jsx
import { useEffect } from "react";
import { YearProvider } from "./context/YearContext";
import BudgetQuiz from "./components/BudgetQuiz";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Overview from "./sections/Overview";
import Revenue from "./sections/Revenue";
import Expenses from "./sections/Expenses";
import Schools from "./sections/Schools";
import { Auxiliary, Tuition } from "./sections/BudgetDetails";
import StudentGovernment from "./sections/StudentGovernment";
import Trends from "./sections/Trends";
import Events from "./sections/Events";

function App() {
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) document.fonts.ready.then(() => target.scrollIntoView());
  }, []);

  return (
    <YearProvider>
      <Header />
      <main>
        <Hero />
        <About />
        <Events />
        <Overview />
        <Revenue />
        <Expenses />
        <Schools />
        <Auxiliary />
        <Tuition />
        <StudentGovernment />
        <Trends />
      </main>
      <Footer />
      <BudgetQuiz />
    </YearProvider>
  );
}

export default App;
