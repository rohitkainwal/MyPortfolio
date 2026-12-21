// Things that should happen once per visit, not once per page view.
//
// The hero intro is gated in two places. index.html sets data-intro="seen"
// before first paint when sessionStorage says it has already played this tab,
// so a reload skips it with no flash. This module covers the same tab moving
// between routes without a reload, where index.html doesn't run again.

const KEY = "intro-played";

export function markIntroPlayed() {
  document.documentElement.dataset.intro = "seen";
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    // Storage blocked (private mode, strict settings): it just replays.
  }
}

// Scroll-in entrances on the home page. Once it has been left, coming back
// should show it as it was rather than fade every card in again.
let entrancesPlayed = false;
export const markEntrancesPlayed = () => {
  entrancesPlayed = true;
};
export const haveEntrancesPlayed = () => entrancesPlayed;
