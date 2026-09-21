import { useEffect, useRef, useState } from "react";

// Reveals content the first time it scrolls into view: a short fade and rise,
// the same one everywhere. Having a single entrance for the whole page is what
// keeps the scroll feeling composed — the flip and blur-scale variants this
// used to offer drew attention to the transition instead of the content.
export default function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ "--delay": `${delay}ms` }}
      className={`reveal ${show ? "show" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
