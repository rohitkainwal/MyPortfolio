// Search and link-preview settings, in one place. vite.config.js reads this
// too: it writes the address into index.html and builds robots.txt and
// sitemap.xml from it, so a new domain means changing SITE_URL here only.
//
// No import.meta.env in this file: the build config imports it under Node.

export const SITE_URL = "https://my-portfolio-zeta-peach-58.vercel.app";

// Under 60 characters, so Google shows it whole.
export const SITE_TITLE = "Ajay Kumar — UI/UX Designer & React Developer";

// About 155 characters: who, what, where, and that the work is open.
export const SITE_DESCRIPTION =
  "Ajay Kumar is a freelance UI/UX designer and React developer in Karnal, India: Figma design, responsive front-ends and full-stack builds. Available for work.";
