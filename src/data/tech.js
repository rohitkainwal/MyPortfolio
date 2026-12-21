import {
  Component,
  Frame,
  MonitorSmartphone,
  PenTool,
  Webhook,
} from "lucide-react";
import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from "react-icons/si";
import FigmaLogo from "../components/FigmaLogo";

// Every tool on the page, with the mark it wears and the hue it casts.
//
// Each one keeps its own brand colour — the same call FigmaLogo already makes
// for its mark: a logo earns its place by being recognisable at a glance, and a
// row of identical grey silhouettes gives that up for nothing.
//
// `color` paints the glyph (and the hover wash on its Skills row). `tint` is
// an RGB triple, kept for a softer wash of the same hue. They are separate fields because for three
// entries they cannot be the same value:
//
//   Express ships as #000000, which vanishes on a dark card, so the glyph takes
//     --ink and flips with the theme. A black wash would only read as a shadow,
//     so its tint borrows --wash-3, the blue-grey this part of the page is
//     already sitting in.
//   REST APIs is not a product and has no mark, so it gets a neutral glyph
//     rather than a logo pretending to be one, and --wash-1 teal for its wash.
//   Figma keeps the real five-colour mark, but a wash needs a single hue, so it
//     takes the #A259FF purple. That reads as Figma more than its #F24E1E
//     orange would, and the orange would collide with Git's #F05032 besides.
export const tech = {
  React: { Icon: SiReact, color: "#61DAFB", tint: [97, 218, 251] },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E", tint: [95, 160, 78] },
  MongoDB: { Icon: SiMongodb, color: "#47A248", tint: [71, 162, 72] },
  Express: { Icon: SiExpress, color: "var(--ink)", tint: [79, 115, 146] },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4", tint: [6, 182, 212] },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E", tint: [247, 223, 30] },
  Git: { Icon: SiGit, color: "#F05032", tint: [240, 80, 50] },
  // No `color`: every path in the mark carries its own fill, so there is no
  // currentColor for a wrapper to set.
  Figma: { Icon: FigmaLogo, tint: [162, 89, 255] },
  Vite: { Icon: SiVite, color: "#646CFF", tint: [100, 108, 255] },
  "REST APIs": { Icon: Webhook, color: "var(--ink-2)", tint: [46, 140, 136] },
  CSS: { Icon: SiCss3, color: "#1572B6", tint: [21, 114, 182] },

  // The design skills are practices, not products, so no logo exists for them.
  // Same call REST APIs makes above: a lucide glyph in --ink-2 rather than a
  // mark pretending to be a brand, with wash hues borrowed from --wash-2..5 —
  // the band the page already drifts through top to bottom.
  Wireframing: { Icon: PenTool, color: "var(--ink-2)", tint: [79, 115, 146] },
  Prototyping: { Icon: Frame, color: "var(--ink-2)", tint: [91, 107, 168] },
  "Design systems": {
    Icon: Component,
    color: "var(--ink-2)",
    tint: [138, 124, 176],
  },
  "Responsive UI": {
    Icon: MonitorSmartphone,
    color: "var(--ink-2)",
    tint: [79, 165, 140],
  },

  // The rest of the skills lists. Same rules as above: a real brand colour
  // where the product has one that survives both themes, --ink where it does
  // not.
  "HTML & CSS": { Icon: SiHtml5, color: "#E34F26", tint: [227, 79, 38] },
  Redux: { Icon: SiRedux, color: "#764ABC", tint: [118, 74, 188] },
  // #880000 is the real mark, and it holds up on a light card but goes to mud
  // on a dark one. light-dark() lifts it there without changing the hue — it
  // reads off `color-scheme`, which :root already sets per theme, so it follows
  // the toggle on its own.
  Mongoose: {
    Icon: SiMongoose,
    color: "light-dark(#880000, #C74634)",
    tint: [136, 0, 0],
  },
  Postman: { Icon: SiPostman, color: "#FF6C37", tint: [255, 108, 55] },
  // Black like Express, so it takes --ink for the same reason.
  Vercel: { Icon: SiVercel, color: "var(--ink)", tint: [120, 122, 130] },
};

// data/Projects.js writes a couple of these names shorter than the canonical
// key. Resolved here rather than by editing the project data, because the short
// forms are what should show on the chips.
const ALIASES = {
  Tailwind: "Tailwind CSS",
  Node: "Node.js",
  // The skills list pairs these; the Git mark stands for both, and unlike
  // GitHub's it is legible on either theme without help.
  "Git & GitHub": "Git",
};

// Returns null for anything unmapped, which renders the chip label on its own.
export const techFor = (name) => tech[ALIASES[name] ?? name] ?? null;

export const techTints = Object.fromEntries(
  Object.entries(tech).map(([name, entry]) => [name, entry.tint])
);
