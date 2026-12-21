import { useEffect, useRef, useState } from "react";
import { cubicBezier } from "motion/react";
import { REDUCED_MOTION, dur, ease } from "../lib/motion";

// A rAF loop rather than Motion's animate(): animate() would pull the whole
// animation engine into the first download for the sake of three numbers.
// Same duration and curve as everything else.
const easing = cubicBezier(...ease);

// Splits "3.5+" into "", "3.5", "+" so the prefix and suffix survive the count.
const PARTS = /^(\D*)([\d.]+)(.*)$/;

const parse = (value) => {
  const [, prefix = "", digits = "", suffix = ""] =
    String(value).match(PARTS) || [];
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return {
    target: digits ? Number(digits) : null,
    format: (n) => `${prefix}${n.toFixed(decimals)}${suffix}`,
  };
};

// Counts a stat up from zero, once, the first time it scrolls into view.
// Anything without digits in it is shown as it is. With reduced motion the
// real number is there from the start.
export default function useCountUp(value) {
  const ref = useRef(null);

  const [display, setDisplay] = useState(() => {
    const { target, format } = parse(value);
    const still = window.matchMedia(REDUCED_MOTION).matches;
    return target === null || still ? String(value) : format(0);
  });

  useEffect(() => {
    const el = ref.current;
    const { target, format } = parse(value);
    if (!el || target === null) return;
    if (window.matchMedia(REDUCED_MOTION).matches) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / (dur.slow * 1000), 1);
          // Land on the exact string, not a float formatted near it.
          setDisplay(t < 1 ? format(target * easing(t)) : String(value));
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
  }, [value]);

  return { ref, display };
}
