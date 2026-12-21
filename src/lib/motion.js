// The motion system. Every animated thing on the site takes its timing from
// here, so the page moves at one tempo instead of a dozen slightly different
// ones. Three durations, one easing curve, a handful of distances.
//
// The CSS half of the system (the hero intro, hover states, reveals) reads
// the same numbers from custom properties in index.css: see the "motion
// tokens" block at the top of that file. They are written twice because CSS
// has to have them before any script runs; if you change one, change both.

export const dur = {
  fast: 0.2, // state changes: hover, cursor, route fade
  base: 0.4, // entrances, shared-element moves
  slow: 0.7, // the hero's masked lines, count-ups, slow zooms
};

// Expo-ish ease-out: most of the distance early, a long soft landing. Same
// curve as --ease in index.css.
export const ease = [0.22, 1, 0.36, 1];

// Gap between items in a staggered group.
export const stagger = 0.06;

// Distances, in px or degrees. Kept small on purpose: motion here should be
// felt rather than watched.
export const distance = {
  rise: 12, // how far an entrance travels up
  lift: 4, // card hover lift
  tilt: 1.5, // max card tilt on desktop, degrees
};

// Ambient loops (the contact gradient, image crossfades) are not UI transitions and
// run on seconds, not tenths. Mirrored as --loop-* in index.css.
export const loop = {
  crossfade: 3.5, // seconds each project screenshot holds
};

export const transition = {
  fast: { duration: dur.fast, ease },
  base: { duration: dur.base, ease },
  slow: { duration: dur.slow, ease },
};

// --- variants -------------------------------------------------------------
// Use with initial="hidden" and animate / whileInView="show".

export const fadeUp = {
  hidden: { opacity: 0, y: distance.rise },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { ...transition.base, delay: i * stagger },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { ...transition.base, delay: i * stagger },
  }),
};

// For a parent whose children carry their own variants.
export const staggerGroup = {
  hidden: {},
  show: { transition: { staggerChildren: stagger } },
};

// Route-level fade. Quick on the way in. The way out lasts as long as a shared
// element takes to land, so the page underneath is still there while it moves
// (see Page in App.jsx).
export const pageFade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: transition.fast },
  exit: { opacity: 0, transition: transition.base },
};

// Shared viewport options for "animate once when it scrolls into view".
export const viewOnce = { once: true, amount: 0.15, margin: "0px 0px -60px 0px" };

// Desktop-only effects (cursor, tilt, magnetic) gate on this rather than on a
// width: a touchscreen laptop at 1440px still has no hover to follow.
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
