import { Github, Linkedin, Dribbble, ArrowUpRight, ExternalLink } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import FigmaLogo from "./FigmaLogo";
import BrandWash, { Swatches } from "./BrandWash";
import TechIcon from "./TechIcon";
import { brands } from "../data/brands";
import { clients, projects } from "../data/Projects";
import { site } from "../data/site";

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-glow section-glow--projects px-4"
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

        <Reveal delay={90} className="mt-4">
          <ClientWork />
        </Reveal>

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

// "https://www.bimquote.com/" -> "bimquote.com". Same call handleOf makes
// below: derived from the link so the two can't drift apart.
const domainOf = (url) => new URL(url).hostname.replace(/^www[.]/, "");

// The client sites, one row each. A row is a link end to end rather than a card
// with a button in it — there is only one thing to open, and at this size a
// button would outweigh the line of copy next to it.
function ClientWork() {
  return (
    <Surface className="card group/card relative overflow-hidden">
      {/* Both rows were built at the same studio, so the card takes its amber
          rather than each row carrying a wash of its own. */}
      <BrandWash brand="teqmavens" />

      <div className="relative flex items-center justify-between gap-3 p-6 pb-4 sm:p-8 sm:pb-5">
        <h3 className="display text-lg sm:text-xl">Company &amp; client work</h3>
        <div className="flex items-center gap-3">
          <Swatches brand="teqmavens" />
          <span className="mono text-[11px] text-ink-3">
            {String(clients.length).padStart(2, "0")}
          </span>
        </div>
      </div>

      <ul className="relative">
        {clients.map((client) => (
          <li key={client.name}>
            {/* One stacked block at every width rather than a row that turns
                into a column: the three-column version squeezed the name to a
                word a line on a phone, and the role has no business being the
                widest thing in the row. */}
            <a
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-t border-line px-6 py-5 transition-colors hover:bg-card-2 sm:px-8"
            >
              <span className="flex items-baseline gap-3">
                <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <span className="text-[14px] font-semibold">
                    {client.name}
                  </span>
                  <span className="mono text-[11px] text-ink-3">
                    {domainOf(client.url)}
                  </span>
                  {client.org && (
                    <span className="mono text-[11px] text-ink-3">
                      at {client.org}
                    </span>
                  )}
                </span>

                <ArrowUpRight
                  size={16}
                  className="ml-auto shrink-0 text-ink-3 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </span>

              <span className="mt-2 block max-w-[62ch] text-[12px] leading-relaxed text-ink-2">
                {client.note}
              </span>

              {/* .chip-mini sets its own display, and index.css is unlayered —
                  so it outranks Tailwind's display utilities and can't be
                  toggled with hidden/inline-flex. It sits on its own line at
                  every width instead. */}
              <span className="chip-mini mono mt-3">{client.role}</span>
            </a>
          </li>
        ))}
      </ul>
    </Surface>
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

          {/* The two things an interviewer looks for and a feature list never
              says: what the work actually was, and whether it shipped. A <dl>
              because that is what a labelled pair is, and because the label
              column can then be set in the metadata face without a wrapper. */}
          {(project.role || project.shipped) && (
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line pt-4">
              {project.role && (
                <>
                  <dt className="mono text-[10px] uppercase tracking-[0.07em] text-ink-3">
                    Role
                  </dt>
                  <dd className="text-[12px] leading-snug text-ink-2">
                    {project.role}
                  </dd>
                </>
              )}
              {project.shipped && (
                <>
                  <dt className="mono text-[10px] uppercase tracking-[0.07em] text-ink-3">
                    Shipped
                  </dt>
                  <dd className="text-[12px] leading-snug text-ink-2">
                    {project.shipped}
                  </dd>
                </>
              )}
            </dl>
          )}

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
