import { useEffect, useRef, useState } from "react";

// Splits "3.5+" into "", "3.5", "+" so the prefix and suffix survive the count.
const PARTS = /^(\D*)([\d.]+)(.*)$/;

// Counts a stat up from zero the first time it scrolls into view.
export default function useCountUp(value, { duration = 1500 } = {}) {
  const ref = useRef(null);
  const [, prefix = "", digits = "", suffix = ""] =
    String(value).match(PARTS) || [];

  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  const target = digits ? Number(digits) : null;

  const [display, setDisplay] = useState(() =>
    target === null ? value : `${prefix}${(0).toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || target === null) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        // Checked here rather than in the effect body so a mid-session change
        // to the OS setting is still respected.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setDisplay(value);
          return;
        }

        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
          setDisplay(
            `${prefix}${(target * eased).toFixed(decimals)}${suffix}`
          );
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, target, prefix, suffix, decimals, duration]);

  return { ref, display };
}
