import { Dribbble, Github, Linkedin, Mail } from "lucide-react";
import FigmaLogo from "../components/FigmaLogo";
import { site } from "./site";

// The one set of profile links, shared by the hero and the footer so the two
// can't drift. Same colour rule as data/tech.js: the real brand hue where the
// product has one that survives both themes, --ink where it does not.
export const socials = [
  // GitHub's mark is black, so it follows the theme instead.
  { Icon: Github, href: site.github, label: "GitHub", color: "var(--ink)" },
  { Icon: Linkedin, href: site.linkedin, label: "LinkedIn", color: "#0A66C2" },
  { Icon: FigmaLogo, href: site.figma, label: "Figma" }, // already multicolour
  { Icon: Dribbble, href: site.dribbble, label: "Dribbble", color: "#EA4C89" },
  {
    Icon: Mail,
    href: `mailto:${site.email}`,
    label: "Email",
    color: "var(--accent)",
  },
];
