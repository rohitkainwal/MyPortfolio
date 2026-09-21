// All the personal content in one place so I don't have to dig through JSX.

export const site = {
  name: "Ajay Kumar",
  brand: "AJAY KUMAR",
  initials: "AK",
  role: "MERN Stack Developer",
  shortRole: "MERN Stack", // used in the small hero badge
  location: "Karnal, Haryana",
  photo: "/profile.webp",
  years: "3.5",
  intro:
    "I design and build web apps end to end — 3.5 years of design work behind me, now shipping full-stack projects with React, Node and MongoDB.",
  // The one line in the accent band under the hero. Kept short on purpose —
  // it is set at display size, so a second sentence would not fit the shape.
  statement:
    "I help startups and small teams turn ideas into fast, reliable web products — designed and built end to end.",
  email: "rohitkainwal@gmail.com",
  github: "https://github.com/rohitkainwal",
  linkedin: "https://www.linkedin.com/in/ajay-kumar-9844ba383",
  figma: "https://www.figma.com/@ajaydesigns",
  dribbble: "https://dribbble.com/rkainwal123",
  resume: "/mern_resume.pdf",
  // Set VITE_CONTACT_ENDPOINT in .env to POST the form instead of opening mail.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || "",
};

export const stats = [
  { value: "3.5+", label: "Years of experience" },
  { value: "20+", label: "Projects shipped" },
  { value: "100%", label: "Responsive builds" },
];

export const skills = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "Tailwind CSS", "HTML & CSS", "Redux"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST APIs"],
  },
  {
    title: "Tools & Design",
    items: ["Git & GitHub", "Figma", "Vite", "Postman", "Vercel"],
  },
];

export const marquee = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Tailwind CSS",
  "JavaScript",
  "Git",
  "Figma",
  "Vite",
  "REST APIs",
];

export const experience = [
  {
    org: "Freelance",
    role: "Full-Stack Developer (MERN)",
    period: "2024 — Present",
    note: "Building REST APIs with Node, Express and MongoDB, wired up to React front-ends.",
  },
  {
    org: "Freelance / Agency",
    role: "Web Designer",
    period: "2021 — 2024",
    note: "Designed and shipped responsive marketing sites and dashboards, Figma through to production.",
  },
];
