import { useEffect, useRef, useState } from "react";
import { haveEntrancesPlayed } from "../lib/session";

// Reveals content the first time it scrolls into view: a short fade and rise,
// the same one everywhere. `index` is the item's place in its group; each
// step adds one stagger to the delay.
//
// This is the fadeUp variant from lib/motion.js, done in CSS (.reveal in
// index.css, same tokens) rather than with a Motion component. The home page
// has about twenty of these, and each Motion component costs start-up time on
// a phone that one observer and a class do not.
//
// Returning to a page that has already played its entrances shows the content
// as it was.
export default function Reveal({ children, index = 0, className = "" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(haveEntrancesPlayed);
  // Shown from the first render: nothing inside should animate in either.
  const [seen] = useState(show);

  useEffect(() => {
    const el = ref.current;
    if (!el || show) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShow(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [show]);

  return (
    <div
      ref={ref}
      style={{ "--i": index }}
      data-seen={seen || undefined}
      className={`reveal ${show ? "show" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
