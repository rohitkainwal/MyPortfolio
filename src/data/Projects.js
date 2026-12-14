// Add a project by pushing another object here.
// `role` and `shipped` render as the labelled pair under the description —
// what the work was, and what came out of it. Drop either and that row goes.
// Leave `live`, `figma` or `image` as "" (or drop the key) and that bit just
// won't render.
// `brand` is optional: name a palette in data/brands.js and the card picks up
// that product's own colours behind its content.

export const projects = [
  {
    title: "NomadGo",
    year: "2026",
    tagline: "India's travel booking platform",
    description:
      "A full travel marketplace — cab booking, hotels and holiday packages in one place, with an AI assistant (Elio) that plans trips and answers questions, plus partner onboarding and user accounts.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind"],
    role: "Design and build, end to end",
    shipped: "Live at nomadgo.in",
    github: "https://github.com/rohitkainwal/nomadgo",
    live: "https://nomadgo.in",
    image: "/nomadgo.webp",
    brand: "nomadgo",
    featured: true,
  },
  {
    title: "WriteHub",
    year: "2026",
    tagline: "Blog platform, designed & built",
    description:
      "Blogging platform where users write, save and publish posts — with drafts, a trending feed, search, and a theming system with dark mode and accent colours.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    role: "Design and build, end to end",
    shipped: "Live at rorprojects.site",
    github: "https://github.com/rohitkainwal/Blog-app",
    live: "https://www.rorprojects.site/",
    image: "/writehub.webp",
    brand: "writehub",
  },
  {
    title: "Nature's Cart",
    year: "2024",
    tagline: "Grocery delivery storefront",
    description:
      "Product listing with filtering, a persistent cart and a fully responsive checkout layout.",
    tech: ["React", "JavaScript", "CSS"],
    role: "UI design and front-end",
    shipped: "Figma prototype, then the live storefront",
    github: "https://github.com/rohitkainwal/e-commerce",
    live: "https://e-commerce-mocha-omega-23.vercel.app/",
    figma: "https://www.figma.com/proto/0RGpD7q0CSo2jmFTjNaGix/E-commerce?page-id=0%3A1&node-id=33-2183&viewport=-41020%2C-2200%2C0.5&t=j9oAgEE8DUINpKYh-1&scaling=min-zoom&content-scaling=fixed",
    image: "/naturescart.png",
    brand: "naturescart",
  },
];

// Sites built for other companies. Short entries, not cards: the work shipped
// under someone else's brand, so each row names the product, says what it does
// in a line and links out — no screenshot, no write-up to speak for it.
export const clients = [
  {
    name: "BIMQuote",
    note: "Construction platform that turns 2D house plans into 3D models, trade-by-trade material takeoffs and contractor quotes.",
    role: "UI/UX & frontend",
    org: "TeQ Mavens",
    url: "https://www.bimquote.com/",
  },
  {
    name: "RAM Windows & Doors",
    note: "Product catalogue and showroom site for a Texas custom aluminium window and door manufacturer.",
    role: "UI/UX & frontend",
    org: "TeQ Mavens",
    url: "https://ramwindows.com",
  },
];
