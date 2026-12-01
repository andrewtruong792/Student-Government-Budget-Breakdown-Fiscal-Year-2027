// useReveal.js
import { useEffect, useRef } from "react";

export default function useReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;
        const observer = new IntersectionObserver((entries) => {
            const entry = entries[0];

            if (entry.isIntersecting) { // mark as visible
                element.classList.add("is-visible");
            }
        });

        observer.observe(element);
        return () => observer.unobserve(element);
    }, []);

    return ref;
}