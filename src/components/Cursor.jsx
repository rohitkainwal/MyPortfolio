import { useEffect, useState } from "react";
import { m, useMotionValue } from "motion/react";
import { transition } from "../lib/motion";

// A small dot that follows the mouse. Over a link or button it grows into a
// soft disc; over a project screenshot it opens up and says "View".
//
// App.jsx only mounts this on a device with a fine pointer and with motion
// allowed, and the chunk is loaded on demand, so phones never download it.
//
// The dot tracks the pointer exactly, with no spring on position: a cursor
// that trails the hand makes everything feel slower to use. Only its size
// eases. It is one 56px circle scaled down rather than a box whose width
// changes, so every change is a transform. It never takes pointer events, and
// the system cursor stays as it is: this sits alongside it, it doesn't replace
// it.

const SIZE = 56;
const SCALE = { dot: 8 / SIZE, link: 28 / SIZE, view: 1 };

const INTERACTIVE = "a, button, [role='button'], label, summary, select";
// Over text fields the I-beam has to be the only thing pointing at the text.
const TEXT_FIELD = "input, textarea, [contenteditable='true']";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [mode, setMode] = useState("dot");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX - SIZE / 2);
      y.set(e.clientY - SIZE / 2);
      setVisible(true);

      const el = e.target instanceof Element ? e.target : null;
      if (!el || el.closest(TEXT_FIELD)) setMode("hidden");
      else if (el.closest("[data-cursor='view']")) setMode("view");
      else if (el.closest(INTERACTIVE)) setMode("link");
      else setMode("dot");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  const shown = visible && mode !== "hidden";

  return (
    <m.div
      aria-hidden="true"
      className="cursor"
      style={{ x, y, width: SIZE, height: SIZE }}
    >
      <m.div
        className={`cursor-disc ${mode === "view" ? "cursor-disc--view" : ""}`}
        initial={false}
        animate={{
          scale: SCALE[mode] ?? SCALE.dot,
          opacity: shown ? (mode === "link" ? 0.35 : 1) : 0,
        }}
        transition={transition.fast}
      >
        <m.span
          className="cursor-label"
          initial={false}
          animate={{ opacity: mode === "view" ? 1 : 0 }}
          transition={transition.fast}
        >
          View
        </m.span>
      </m.div>
    </m.div>
  );
}
