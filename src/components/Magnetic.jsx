import { useCallback, useEffect, useRef } from "react";

// Pulls its child gently towards the cursor, then springs it back on leave.
// Drives the `translate` property so it never clashes with the `transform`
// already on .btn:hover — but that also means the child must not use Tailwind's
// translate-* utilities, which compile to the same property.
//
// The wrapper is inline-flex on purpose: `translate` has no effect on a
// display:inline box.
export default function Magnetic({ children, strength = 0.28, className = "" }) {
  const ref = useRef(null);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onPointerMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el || e.pointerType !=="mouse") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const rect = el.getBoundingClientRect();
      const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (e.clientY - (rect.top + rect.height / 2)) * strength;

      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty("--pull-x", `${x}px`);
        el.style.setProperty("--pull-y", `${y}px`);
      });
    },
    [strength]
  );

  const onPointerLeave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--pull-x", "0px");
    el.style.setProperty("--pull-y", "0px");
  }, []);

  return (
    <span
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`magnetic inline-flex ${className}`}
    >
      {children}
    </span>
  );
}
