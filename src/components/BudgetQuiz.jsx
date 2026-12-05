import { useId, useRef, useState } from "react";
import Icon from "./Icon";
import "./BudgetQuiz.css";

const sampleQuestion = {
    prompt: "What does an operating budget show?",
    options: [
        { id: "actuals", label: "What the university actually spent last year" },
        { id: "plan", label: "What the university expects to earn and spend" },
        { id: "tuition", label: "Only what students pay in tuition" },
    ],
    answer: "plan",
    explanation: "An operating budget is a plan for revenues and expenses for the year.",
};

export default function BudgetQuiz({ question = sampleQuestion }) {
    const dialog = useRef(null);
    const launcher = useRef(null);
    const backdropPress = useRef(false);
    const id = useId();
    const [selected, setSelected] = useState(null);
    const [submitted, setSubmitted] = useState(false);

    function handleClose() {
        setSelected(null);
        setSubmitted(false);
        launcher.current?.focus({ preventScroll: true });
    }

    function checkAnswer(event) {
        event.preventDefault();
        if (selected !== null) setSubmitted(true);
    }

    return (
        <>
            <button ref={launcher} type="button" className="budget-quiz-launcher"
                aria-label="Open budget quiz" aria-haspopup="dialog" aria-controls={id} title="Budget quiz"
                onClick={() => dialog.current.showModal()}
            >
                <span aria-hidden="true"><Icon name="fileCheck" size={24} /></span>
            </button>

            <dialog ref={dialog} className="budget-quiz" id={id} aria-labelledby={`${id}-title`}
                onClose={handleClose}
                onPointerDown={(event) => { backdropPress.current = event.target === event.currentTarget; }}
                onClick={(event) => {
                    if (backdropPress.current && event.target === event.currentTarget) dialog.current.close();
                }}
            >
                <div className="budget-quiz__panel">
                    <button type="button" className="budget-quiz__close" aria-label="Close budget quiz"
                        onClick={() => dialog.current.close()}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                            <path d="m6 6 12 12M18 6 6 18" />
                        </svg>
                    </button>
                    <p className="eyebrow budget-quiz__tag">Sample question</p>
                    <h2 id={`${id}-title`}>Budget quick quiz</h2>
                    <form onSubmit={checkAnswer}>
                        <fieldset className="budget-quiz__question">
                            <legend>{question.prompt}</legend>
                            {question.options.map(({ id: optionId, label }) => (
                                <label className="budget-quiz__answer" key={optionId}>
                                    <input type="radio" name={`${id}-answer`} value={optionId} checked={selected === optionId}
                                        onChange={() => { setSelected(optionId); setSubmitted(false); }} />
                                    {label}
                                </label>
                            ))}
                        </fieldset>
                        <button type="submit" className="pill pill--yellow" disabled={selected === null}>
                            Check answer
                        </button>
                        <div role="status" className="budget-quiz__feedback">
                            {submitted && (selected === question.answer
                                ? <><strong>Correct!</strong> {question.explanation}</>
                                : <>Not quite. Pick another answer and try again.</>)}
                        </div>
                    </form>
                </div>
            </dialog>
        </>
    );
}
