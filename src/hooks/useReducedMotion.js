import { useEffect, useState } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// Lets the JS-driven animation opt out the same way the CSS in index.css does.
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia(QUERY).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
