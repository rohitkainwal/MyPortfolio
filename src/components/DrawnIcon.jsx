import { m, useReducedMotion } from "motion/react";
import { dur, ease, stagger, viewOnce } from "../lib/motion";

// Line icons that draw themselves the first time they scroll into view: each
// stroke runs from nothing to whole, one after the next. Drawn here rather
// than taken from lucide because the animation needs each stroke as its own
// path.
//
// This animates the stroke, not transform or opacity. It is one of two
// deliberate exceptions to that rule (the case study wipe is the other), on a
// 20px icon where the repaint costs next to nothing. With reduced motion the
// icon is simply there.
const ICONS = {
  // A bezier curve with its two anchors and their handles: the pen tool.
  design: [
    "M5 18C7 9 17 9 19 18",
    "M5 18L9 7",
    "M19 18L15 7",
    "M3.5 16.5h3v3h-3z",
    "M17.5 16.5h3v3h-3z",
    "M9 4.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3",
    "M15 4.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3",
  ],
  // Angle brackets around a slash.
  frontend: ["M8 7L3 12L8 17", "M16 7L21 12L16 17", "M14 4L10 20"],
  // A database: lid, body, and one band round the middle.
  backend: [
    "M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0",
    "M4 6v12a8 3 0 0 0 16 0V6",
    "M4 12a8 3 0 0 0 16 0",
  ],
};

const draw = {
  hidden: { pathLength: 0 },
  show: (i) => ({
    pathLength: 1,
    transition: { duration: dur.slow, ease, delay: i * stagger * 2 },
  }),
};

export default function DrawnIcon({ kind, size = 20, className = "" }) {
  const reduced = useReducedMotion();
  const paths = ICONS[kind];
  if (!paths) return null;

  return (
    <m.svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      initial={reduced ? false : "hidden"}
      whileInView="show"
      viewport={viewOnce}
    >
      {paths.map((d, i) => (
        <m.path key={d} d={d} data-draw="" variants={draw} custom={i} />
      ))}
    </m.svg>
  );
}
