// All the personal content in one place so I don't have to dig through JSX.

// The year the first job in `experience` started. The stat card counts from
// here and that entry's period is written from it, so the headline number and
// the dates underneath it can't drift apart — and the number is right next
// January without anyone remembering to change it.
const CAREER_START = 2021;
// Written once, in the spaced form it is read aloud in. The tel: href just
// closes the gaps up: a dialler wants an unbroken string, a person wants the
// grouping. Plain split/join rather than a character class, which is one
// backslash away from stripping the digits instead of the spaces.
const phone = "+91 88138 67972";
const years = String(new Date().getFullYear() - CAREER_START);

export const site = {
  name: "Ajay Kumar",
  brand: "AJAY KUMAR",
  initials: "AK",
  role: "UI/UX Developer",
  shortRole: "UI/UX", // used in the small hero badge
  location: "Karnal, Haryana",
  // Read by the clock on the hero's map card. The label is spelt out rather
  // than derived from the zone because "Asia/Kolkata" is not what anyone calls
  // the time here.
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST",
  coords: "29.69° N, 76.99° E",
  photo: "/profile.webp",
  years,
  intro:
    "I design interfaces and then build them — from Figma wireframes through to responsive, accessible React front-ends that hold up on a phone.",
  // The one line in the accent band under the hero. Kept short on purpose —
  // it is set at display size, so a second sentence would not fit the shape.
  statement:
    "I help small teams turn rough ideas into interfaces people can actually use — designed in Figma, built in React.",
  // Words in the statement set in the red. Matched without punctuation.
  statementKeywords: ["rough", "ideas", "actually", "use"],
  email: "rohitkainwal@gmail.com",
  phone,
  phoneHref: `tel:${phone.split(" ").join("")}`,
  github: "https://github.com/rohitkainwal",
  linkedin: "https://www.linkedin.com/in/ajay-kumar-02a160444/",
  figma: "https://www.figma.com/@ajaydesigns",
  dribbble: "https://dribbble.com/rkainwal123",
  resume: "/mern_resume.pdf",
  // Set VITE_CONTACT_ENDPOINT in .env to POST the form instead of opening mail.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
};

// Three numbers that can be checked against the rest of the page: the years
// come from CAREER_START, and the products are the five sitting in Projects and
// clients below. "100% responsive" was the fourth kind of number — the kind
// that sounds like a claim and measures nothing.
export const stats = [
  { value: `${years}+`, label: "Years of experience" },
  { value: "20+", label: "Projects shipped" },
  { value: "5", label: "Products live today" },
];

// Design leads, frontend follows, and the backend row is here because the work
// is real — not because this page is selling it. Five items each keeps the
// count badges on the three cards even.
export const skills = [
  {
    title: "Design",
    brand: "design",
    items: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "Design systems",
      "Responsive UI",
    ],
  },
  {
    title: "Frontend",
    brand: "frontend",
    items: ["React", "JavaScript", "Tailwind CSS", "HTML & CSS", "Redux"],
  },
  {
    title: "Backend & tools",
    brand: "backend",
    items: ["Node.js", "Express", "MongoDB", "Git & GitHub", "Vercel"],
  },
];

// How a project runs, start to finish: the "How I work" section. `phase`
// groups the steps into the three stages written on each card.
export const process = [
  { title: "Discover", phase: "Research", icon: "search", text: "Interviews, audits and data." },
  { title: "Define", phase: "Research", icon: "target", text: "Personas and the core problem." },
  { title: "Ideate", phase: "Design", icon: "flow", text: "User flows and wireframes." },
  { title: "Design", phase: "Design", icon: "pen", text: "UI, design system, prototype." },
  { title: "Test", phase: "Design", icon: "users", text: "Usability tests, then iterate." },
  { title: "Build & launch", phase: "Build", icon: "rocket", text: "React build, ship, measure." },
];

export const experience = [
  {
    org: "Freelance",
    role: "UI/UX Developer",
    period: "2025 — Present",
    note: "Designing interfaces in Figma and shipping them as React front-ends — design systems, responsive layouts, and the Node APIs behind them when a project needs one.",
  },
  {
    // url is optional: About links the name out when it is here, and renders it
    // as plain text when it isn't.
    org: "TeQ Mavens",
    role: "UI/UX Developer",
    period: `${CAREER_START} — 2025`,
    url: "https://www.teqmavens.com/",
    logo: "/teqmavens-logo.png",
    note: "Product UI at a custom software studio — designing client work in Figma and building the front-ends, including BIMQuote's construction platform and the RAM Windows & Doors catalogue site.",
  },
];
