import { Github, Linkedin, Dribbble, ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import FigmaLogo from "./FigmaLogo";
import BrandWash, { Swatches } from "./BrandWash";
import TechIcon from "./TechIcon";
import { brands } from "../data/brands";
import { projects } from "../data/Projects";
import { site } from "../data/site";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-glow section-glow--projects px-4 pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've built"
          subtitle="A few things I designed and shipped end to end — source on GitHub, design files on Figma."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={i * 90}
              className={project.featured ? "md:col-span-2" : ""}
            >
              <ProjectCard project={project} index={i} />
            </Reveal>
          ))}
        </div>

        {/* Four doors out of the section, each in its own brand's colours.
            Two-up on tablet rather than four, which would shave the titles
            down to a word a line. */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={100} className="h-full">
            <ProfileCard
              href={site.github}
              logo={<Github size={19} style={{ color: "var(--ink)" }} />}
              eyebrow="Code"
              title="See everything on GitHub"
              brand="github"
            />
          </Reveal>
          <Reveal delay={190} className="h-full">
            <ProfileCard
              href={site.figma}
              logo={<FigmaLogo size={21} />}
              eyebrow="Design"
              title="See my design work on Figma"
              brand="figma"
            />
          </Reveal>
          <Reveal delay={280} className="h-full">
            <ProfileCard
              href={site.linkedin}
              logo={<Linkedin size={19} style={{ color: "#0A66C2" }} />}
              eyebrow="Profile"
              handle={site.name}
              title="Connect with me on LinkedIn"
              brand="linkedin"
            />
          </Reveal>
          <Reveal delay={370} className="h-full">
            <ProfileCard
              href={site.dribbble}
              logo={<Dribbble size={19} style={{ color: "#EA4C89" }} />}
              eyebrow="Shots"
              title="Browse my shots on Dribbble"
              brand="dribbble"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  // The featured card spans both columns, so it sits side by side with its
  // screenshot instead of leaving a gap on the right.
  const wide = project.featured;

  // Hands the product's own mid-tone to the chips and the screenshot border
  // below. One variable rather than three inline styles, so a card that has no
  // brand falls back once, in CSS, instead of at every use site.
  const brandHue = project.brand ? brands[project.brand][2] : null;

  return (
    <Surface
      as="article"
      style={brandHue ? { "--brand": brandHue } : undefined}
      className={`card group relative h-full overflow-hidden ${
        wide ? "grid gap-6 p-6 md:grid-cols-2 md:items-center" : "flex flex-col"
      }`}
    >
      {project.brand && <BrandWash brand={project.brand} />}

      {!wide && <Shot project={project} className="p-2.5 pb-0" />}

      <div
        className={`relative ${
          wide ? "" : "flex flex-1 flex-col justify-between gap-5 p-6"
        }`}
      >
        <div>
          {/* Same swatch row the profile cards carry, so the two grids in
              this section read as one family. */}
          <div className="flex items-center gap-3">
            {/* inline-block: `translate` is ignored on an inline box. */}
            <span className="mono inline-block text-[11px] text-ink-3">
              {String(index + 1).padStart(2, "0")} — {project.year}
            </span>
            {project.brand && (
              <Swatches brand={project.brand} className="ml-auto" />
            )}
          </div>

          <h3 className={`display mt-2.5 ${wide ? "text-xl" : "text-lg"}`}>
            {project.title}
          </h3>

          {project.tagline && (
            <p className="mt-1.5 text-[12px] text-ink-3">{project.tagline}</p>
          )}

          <p className="mt-3 text-[13px] leading-relaxed text-ink-2">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => (
              <span key={tech} className="chip-mini mono">
                <TechIcon name={tech} size={12} />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.live && (
            <Magnetic strength={0.35}>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                Live site
                <ExternalLink size={14} />
              </a>
            </Magnetic>
          )}
          <Magnetic strength={0.35}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <Github size={14} />
              Source
            </a>
          </Magnetic>
          {/* "Prototype", not "Figma" — the mark already says Figma, and the
              link is a /proto/ URL, so the word can carry what it opens. */}
          {project.figma && (
            <Magnetic strength={0.35}>
              <a
                href={project.figma}
                target="_blank"
                rel="noopener noreferrer"
                style={{ "--brand": "#A259FF" }}
                className="btn btn-ghost btn-brand btn-sm"
              >
                <FigmaLogo size={14} />
                Prototype
              </a>
            </Magnetic>
          )}
        </div>
      </div>

      {wide && project.image && <Shot project={project} />}
    </Surface>
  );
}

// Screenshot, or a neutral placeholder so every card keeps the same rhythm.
//
// aspect-video, not a taller box: the captures are 16:9, and any other ratio
// makes object-cover crop them — which on a dense UI screenshot means slicing
// off the nav or a column edge. Matching the source means nothing is lost and
// the card gets shorter into the bargain.
//
// The frame and the image are separate elements on purpose. They used to be
// one: the <img> carried the border and the radius and was also the thing that
// scaled on hover, so the border thickened with it and the growing picture
// spilled out of its own rounded corners into the square ones of the wrapper.
// Now the frame holds the border, the radius and the clipping and never moves,
// and only the picture inside it scales.
//
// Positioned, so it paints above a BrandWash — an absolutely positioned sibling
// would otherwise cover a static one regardless of DOM order.
function Shot({ project, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="shot-frame aspect-video w-full overflow-hidden rounded-xl border bg-card-2">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            loading="lazy"
            decoding="async"
            className="shot-img h-full w-full object-cover object-top"
          />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <span className="display text-xl text-ink-3">{project.title}</span>
          </div>
        )}
      </div>
    </div>
  );
}

//"https://www.figma.com/@ajaydesigns" ->"@ajaydesigns". Derived from the URL
// rather than stored again in site.js, so the two can never drift apart.
const handleOf = (url) => {
  const last = url.split("/").filter(Boolean).pop();
  return last.startsWith("@") ? last : "@" + last;
};

// Link out to a profile — one shape for all three so the row reads as a set.
// `brand` names a palette in data/brands.js, which dresses the card in that
// company's colours. `handle` overrides the one derived from the URL, for
// LinkedIn where the slug is not something anyone would want to read.
function ProfileCard({ href, logo, eyebrow, title, brand, handle }) {
  return (
    <Surface
      as="a"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="card shine group relative flex h-full flex-col justify-between gap-10 overflow-hidden p-8"
    >
      {brand && <BrandWash brand={brand} />}

      <div className="relative flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-card-2">
          {logo}
        </span>
        <span >
          <span className="mono block text-[11px] text-ink-3">{eyebrow}</span>
          <span className="block text-[12px] font-semibold tracking-tight">
            {handle || handleOf(href)}
          </span>
        </span>
        {brand && <Swatches brand={brand} className="ml-auto" />}
      </div>

      <div className="relative flex items-end justify-between gap-6">
        <span className="display text-lg sm:text-xl">{title}</span>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-btn text-btn-ink transition-transform duration-500 group-hover:rotate-45">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Surface>
  );
}
