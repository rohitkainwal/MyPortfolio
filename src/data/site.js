// All the personal content in one place so I don't have to dig through JSX.

export const site = {
  name: "Ajay Kumar",
  brand: "AJAY KUMAR",
  initials: "AK",
  role: "UI/UX Developer",
  shortRole: "UI/UX", // used in the small hero badge
  location: "Karnal, Haryana",
  photo: "/profile.webp",
  years: "3.9",
  intro:
    "I design interfaces and then build them — close to 4 years of UI/UX work, from Figma wireframes through to responsive, accessible React front-ends.",
  // The one line in the accent band under the hero. Kept short on purpose —
  // it is set at display size, so a second sentence would not fit the shape.
  statement:
    "I help startups and small teams turn rough ideas into interfaces people actually enjoy using — designed in Figma, built in React.",
  email: "rohitkainwal@gmail.com",
  github: "https://github.com/rohitkainwal",
  linkedin: "https://www.linkedin.com/in/ajay-kumar-02a160444/",
  figma: "https://www.figma.com/@ajaydesigns",
  dribbble: "https://dribbble.com/rkainwal123",
  resume: "/mern_resume.pdf",
  // Set VITE_CONTACT_ENDPOINT in .env to POST the form instead of opening mail.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
};

export const stats = [
  { value: "3.9", label: "Years of experience" },
  { value: "20+", label: "Interfaces shipped" },
  { value: "100%", label: "Responsive builds" },
];

// Design leads, frontend follows, and the backend row is here because the work
// is real — not because this page is selling it. Five items each keeps the
// count badges on the three cards even.
export const skills = [
  {
    title: "Design",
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
    items: ["React", "JavaScript", "Tailwind CSS", "HTML & CSS", "Redux"],
  },
  {
    title: "Backend & tools",
    items: ["Node.js", "Express", "MongoDB", "Git & GitHub", "Vercel"],
  },
];

// Feeds the hero marquee and the ring in Skills. Design and code alternate so
// neither half of the work reads as an afterthought, and so the ring's wash
// keeps moving between hues rather than sitting in one family.
export const marquee = [
  "Figma",
  "React",
  "Prototyping",
  "Tailwind CSS",
  "Design systems",
  "JavaScript",
  "Wireframing",
  "CSS",
  "Node.js",
  "Git",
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
    period: "2021 — 2025",
    url: "https://www.teqmavens.com/",
    logo: "/teqmavens-logo.png",
    note: "Product UI at a custom software studio — designing client work in Figma and building the front-ends, including BIMQuote's construction platform and the RAM Windows & Doors catalogue site.",
  },
];
