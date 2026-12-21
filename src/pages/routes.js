import preloadable from "../lib/preloadable";

// The case study chunk. Project cards call CaseStudy.preload() on hover and
// focus, and Home calls it once the browser is idle, so it is usually in
// before anyone clicks.
export const CaseStudy = preloadable(() => import("./CaseStudy"));
