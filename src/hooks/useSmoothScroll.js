import { useEffect } from "react";
import "lenis/dist/lenis.css";
import { dur } from "../lib/motion";
import afterLoad from "../lib/afterLoad";

// Lenis takes the wheel off the browser and eases the page toward where the
// wheel asked for, a fraction of the remaining distance per frame. One instance
// for the page, kept at module scope so scrollToTop() below can reach it
// without threading a ref through the tree.
let lenis = null;

// How much of the remaining distance is covered each frame. 0.1 is Lenis's
// default and lands close to a native scroll: smooth, but the page stops when
// the wheel does. Lower values add drift after the wheel stops, which reads as
// the page lagging behind the hand.
const LERP = 0.1;

// Anchor jumps run on a duration instead of the lerp, so a click from the nav
// to Contact takes the same beat as a click to Projects rather than one
// proportional to how far down the page it is.
const JUMP = dur.slow; // seconds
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

// Jump straight to a position with no easing. Used by route changes, which
// have to land the new page at its scroll position before anything paints.
export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  // "instant" overrides scroll-behavior: smooth on <html>, which is in charge
  // until Lenis has loaded.
  window.scrollTo({ top: y, behavior: "instant" });
}

// Holds the page still while a route transition runs, so a wheel turn in that
// moment can't scroll the page that is on its way out.
export function pauseScroll(paused) {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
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

    // Lenis arrives in its own chunk once the page has loaded: it only
    // changes how the wheel feels, so it has no business delaying the first
    // paint. Until then, scroll-behavior: smooth in index.css handles anchors.
    let cancelled = false;
    afterLoad()
      .then(() => import("lenis"))
      .then(({ default: Lenis }) => {
        if (!cancelled) lenis = create(Lenis, pad);
      })
      .catch(() => {
        // No Lenis means native scrolling, which works fine.
      });

    // Lenis checks prefers-reduced-motion itself (respectReducedMotion), so
    // there is nothing to wire up for it here.
    return () => {
      cancelled = true;
      lenis?.destroy();
      lenis = null;
    };
  }, []);
}

function create(Lenis, pad) {
  return new Lenis({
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
}
