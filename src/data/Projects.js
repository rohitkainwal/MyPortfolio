// Add a project by pushing another object here.
// `role` and `shipped` render as the labelled pair under the description —
// what the work was, and what came out of it. Drop either and that row goes.
// Leave `live` or `figma` as "" (or drop the key) and that bit just won't
// render.
//
// `slug` is the case study's address: /work/<slug>. Every project gets a page,
// built from the fields below.
//
// `images` are screenshots, 16:9-ish, all the same shape. The first is the
// cover. With two or more, the card crossfades through them while it is on
// screen and the case study shows the rest further down. Leave it [] and the
// card shows a placeholder.
//
// `story` is optional, the longer write-up on the case study page: a summary,
// the problem, and the decisions that shaped the product. Only add what is
// true; a project without one gets a shorter page, not a padded one.
// `brand` is optional: name a palette in data/brands.js and the card picks up
// that product's own colours behind its content.
//
// `kind` is the filter tab a project sits under (see `filters` below).

export const projects = [
  {
    slug: "nomadgo",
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
    images: ["/nomadgo.webp"],
    brand: "nomadgo",
    kind: "fullstack",
    featured: true,
    story: {
      summary:
        "A travel super-app for Rajasthan, Uttarakhand and Himachal that puts cabs, hotels, packages and an AI trip planner in one booking flow.",
      problem:
        "Planning a trip to Rajasthan, Uttarakhand or Himachal means booking the cab, the hotel and the itinerary on different sites, then matching dates, pickups and prices by hand. On hill routes, where road times are hard to judge, that gap is where trips go wrong.",
      question:
        "How might we let someone plan and book a whole regional trip in one place, without needing to know the terrain?",
      decisions: [
        {
          title: "One search for cabs, hotels and packages",
          why: "A trip is one plan to the traveller, so the home screen starts from where and when and fans out from there.",
          tradeoff:
            "A more complex search and backend than three separate booking pages.",
        },
        {
          title: "Elio, the AI planner, beside the flow, not in front of it",
          why: "Confident bookers can go straight to booking; unsure ones get help one tap away.",
          tradeoff:
            "Fewer people discover the assistant than if the app opened on a chat.",
        },
        {
          title: "Mobile first, one thumb per step",
          why: "Most trip planning happens on a phone, often on the move.",
          tradeoff: "Side-by-side comparison on desktop needed extra work later.",
        },
      ],
    },
  },
  {
    slug: "writehub",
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
    images: ["/writehub.webp"],
    brand: "writehub",
    kind: "fullstack",
  },
  {
    slug: "natures-cart",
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
    images: ["/naturescart.webp"],
    brand: "naturescart",
    kind: "design",
  },
];

// Sites built for other companies. Short entries, not cards: the work shipped
// under someone else's brand, so each row names the product, says what it does
// in a line and links out — no screenshot, no write-up to speak for it.
// The tabs over the Work grid. "clients" shows only the client list; "all"
// shows the projects and the client list.
export const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "design", label: "Design & UI" },
  { id: "clients", label: "Client work" },
];

export const projectBySlug = (slug) => projects.find((p) => p.slug === slug);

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
