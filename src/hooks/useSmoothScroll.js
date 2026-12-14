import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Lenis takes the wheel off the browser and eases the page toward where the
// wheel asked for, a fraction of the remaining distance per frame. One instance
// for the page, kept at module scope so scrollToTop() below can reach it
// without threading a ref through the tree.
let lenis = null;

// How much of the remaining distance is covered each frame. Lenis defaults to
// 0.1, which lands close to a native scroll; lower values keep the page moving
// after the wheel has stopped, which is the drift this asks for. Far below this
// and the page stops feeling connected to the hand — you turn the wheel and
// wait for the page to agree.
const LERP = 0.07;

// Anchor jumps run on a duration instead of the lerp, so a click from the nav
// to Contact takes the same beat as a click to Projects rather than one
// proportional to how far down the page it is.
const JUMP = 1.3; // seconds
// Expo-out: most of the distance goes in the first third, so a long jump still
// reads as quick while the landing settles instead of hitting a wall.
const EASE = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

// Everything that scrolls the page on its own goes through here. It falls back
// to the browser's smooth scroll, which is what runs before the hook has
// mounted and under reduced motion, where Lenis stands itself down.
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { duration: JUMP, easing: EASE });
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function useSmoothScroll() {
  useEffect(() => {
    // The fixed navbar is already cleared by scroll-padding-top in index.css.
    // Read it back rather than writing 7rem in two places and watching them
    // drift — Lenis computes its own target and would otherwise land a navbar's
    // height too low.
    const pad =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) ||
      0;

    lenis = new Lenis({
      lerp: LERP,
      autoRaf: true,
      // Lenis doesn't preventDefault on these, so the hash still lands in the
      // URL and the focus point still moves — it just overrides the browser's
      // instant jump on the next frame.
      anchors: { offset: -pad, duration: JUMP, easing: EASE },
      // A touch screen already scrolls with momentum of its own, and syncing to
      // it reads as lag under the finger. Wheel and trackpad only.
      syncTouch: false,
    });

    // Lenis checks prefers-reduced-motion itself (respectReducedMotion), so
    // there is nothing to wire up for it here.
    return () => {
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}
