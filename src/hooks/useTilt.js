import { useEffect } from "react";
import { FINE_POINTER, REDUCED_MOTION, distance } from "../lib/motion";

// Leans the card under the mouse a degree or so towards it. One listener for
// the whole page rather than one per card: it finds the [data-tilt] card under
// the pointer and writes two custom properties to it, which the .surface hover
// rule in index.css turns into a rotation. The transition on .surface does the
// easing, so there is no animation loop here.
//
// Mouse only. Touch and pen never get it, nor does a visitor who has asked for
// reduced motion.
export default function useTilt() {
  useEffect(() => {
    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia(REDUCED_MOTION);

    let card = null;
    let frame = 0;

    const reset = () => {
      if (!card) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
      card = null;
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse" || !fine.matches || reduce.matches) return;

      const next = e.target.closest?.("[data-tilt]");
      if (next !== card) reset();
      if (!next) return;
      card = next;

      const { clientX, clientY } = e;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!card) return;
        const r = card.getBoundingClientRect();
        // -0.5..0.5 across the card.
        const x = (clientX - r.left) / r.width - 0.5;
        const y = (clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-y * 2 * distance.tilt).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * 2 * distance.tilt).toFixed(2)}deg`);
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      reset();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      reset();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);
}
