import { jumpTo, pauseScroll } from "../hooks/useSmoothScroll";

// Route changes with a shared element in them.
//
// Motion measures layout in page coordinates: where an element sits on screen
// plus how far the window is scrolled. Swap a page scrolled 2,000px down for
// one at the top and the project image would be measured 2,000px apart from
// itself and fly in from off screen. So during a transition the window scroll
// is not allowed to change:
//
//   1. The leaving page stays where it is, in normal flow, and fades out.
//   2. The arriving page is pinned over it (.page--entering: fixed, its own
//      scroll box) and scrolled internally to where it should open.
//   3. Once the leaving page has faded out, and before React removes it, the
//      leaving page is lifted out of flow too, the arriving page drops back
//      into it, and the window is set to the arriving page's offset. Nothing
//      moves on screen.
//
// Step 3 has to beat React's removal of the old page. Taking a tall page out
// of the document makes the browser clamp the window scroll, and if that
// happens inside the commit, Motion reads it as the image having moved
// thousands of pixels and animates it back. AnimatePresence calls
// onExitComplete before that commit runs, which is where settlePage hooks in.
// It also changes the DOM directly rather than through React state, for the
// same reason.

// Where the home page was scrolled to when it was left, so returning to it
// puts the visitor back at the card they opened. Read when the next page
// arrives, while the home page is still in place.
let homeScroll = null;

// Where an arriving page should open.
function openingOffset(el) {
  if (!el.querySelector("#home")) return 0;
  if (homeScroll !== null) return homeScroll;

  // Arrived on a case study directly, then went "back to work": open at the
  // projects section rather than the top.
  const target = el.querySelector("#projects");
  if (!target) return 0;
  const pad =
    parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  return target.getBoundingClientRect().top - el.getBoundingClientRect().top - pad;
}

let entering = null;
let safety = 0;

export function enterPage(el) {
  const leavingHome = [...document.querySelectorAll(".page")].some(
    (page) => page !== el && page.querySelector("#home")
  );
  if (leavingHome) homeScroll = window.scrollY;

  entering = el;
  pauseScroll(true);
  el.classList.add("page--entering");
  el.scrollTop = openingOffset(el);

  // onExitComplete normally settles the page; this covers a transition that
  // never gets one (a page interrupted mid-exit, say).
  clearTimeout(safety);
  safety = setTimeout(settlePage, 1500);
}

export function settlePage() {
  clearTimeout(safety);
  const el = entering;
  entering = null;
  if (!el) return;

  const y = el.scrollTop;
  document.querySelectorAll(".page").forEach((page) => {
    if (page !== el) page.classList.add("page--leaving");
  });
  el.classList.remove("page--entering");
  jumpTo(y);
  pauseScroll(false);
}
