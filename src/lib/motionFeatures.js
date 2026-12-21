// Loaded on its own, after the page has rendered: <LazyMotion> in main.jsx
// imports this so the animation engine stays out of the first download.
// domMax rather than domAnimation because the project card -> case study move
// relies on layoutId, which only domMax includes.
export { domMax as default } from "motion/react";
