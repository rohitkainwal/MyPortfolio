import { useEffect, useRef, useState } from "react";
import { Link } from "../lib/router";
import { AnimatePresence, m, useInView } from "motion/react";
import {
  Github,
  Linkedin,
  Dribbble,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import FigmaLogo from "./FigmaLogo";
import BrandWash, { Swatches } from "./BrandWash";
import TechIcon from "./TechIcon";
import SwipeDots from "./SwipeDots";
import { brands } from "../data/brands";
import { clients, filters, projects } from "../data/Projects";
import { site } from "../data/site";
import { CaseStudy } from "../pages/routes";
import useReducedMotion from "../hooks/useReducedMotion";
import { loop, transition } from "../lib/motion";
import { pauseScroll } from "../hooks/useSmoothScroll";

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [quick, setQuick] = useState(null);
  const row = useRef(null);

  const shown =
    filter === "clients"
      ? []
      : projects.filter((p) => filter === "all" || p.kind === filter);
  const showClients = filter === "all" || filter === "clients";
  const countOf = (id) =>
    id === "all"
      ? projects.length + clients.length
      : id === "clients"
        ? clients.length
        : projects.filter((p) => p.kind === id).length;

  return (
    <section
      id="projects"
      className="section-glow section-glow--projects px-4"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects I've built"
          subtitle="Designed and shipped end to end."
        />

        {/* Filter tabs. Buttons with aria-pressed rather than a tablist: they
            narrow one list instead of switching between panels. */}
        <Reveal className="mb-4">
          <div
            role="group"
            aria-label="Filter projects"
            className="filter-bar card"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="filter-tab"
              >
                {filter === f.id && (
                  <m.span
                    layoutId="filter-pill"
                    transition={transition.base}
                    className="filter-pill"
                  />
                )}
                <span className="relative">{f.label}</span>
                <span className="mono relative text-[10px] opacity-60">
                  {countOf(f.id)}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* A grid, and on a phone a row you swipe through (.swipe). */}
        <div ref={row} className="swipe grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, i) => (
              <m.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={transition.base}
                className={
                  project.featured && shown.length > 1 ? "md:col-span-2" : ""
                }
              >
                <Reveal index={i} className="h-full">
                  <ProjectCard
                    project={project}
                    index={projects.indexOf(project)}
                    wide={project.featured && shown.length > 1}
                    onQuickView={() => setQuick(project)}
                  />
                </Reveal>
              </m.div>
            ))}
          </AnimatePresence>
        </div>
        <SwipeDots target={row} count={shown.length} />

        {showClients && (
          <Reveal index={1} className={shown.length ? "mt-4" : ""}>
            <ClientWork />
          </Reveal>
        )}

        {/* Four doors out of the section, each in its own brand's colours.
            Two-up on tablet rather than four, which would shave the titles
            down to a word a line. */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILES.map((profile, i) => (
            <Reveal key={profile.brand} index={i} className="h-full">
              <ProfileCard {...profile} />
            </Reveal>
          ))}
        </div>
      </div>

      <QuickView project={quick} onClose={() => setQuick(null)} />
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

function ProjectCard({ project, index, wide, onQuickView }) {
  // Hands the product's own mid-tone to the chips and the screenshot border
  // below. One variable rather than three inline styles, so a card that has no
  // brand falls back once, in CSS, instead of at every use site.
  const brandHue = project.brand ? brands[project.brand][2] : null;

  return (
    <Surface
      as="article"
      // The featured card is mostly text across two columns; leaning it reads
      // as the paragraph sliding, so only the smaller cards tilt.
      tilt={!wide}
      onPointerEnter={CaseStudy.preload}
      onFocus={CaseStudy.preload}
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

          {/* The short version. The full write-up, role and links are one
              click away in Quick view, and further in the case study. */}
          <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">
            {project.tagline}
          </p>

          <div className="stagger mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech, j) => (
              <span key={tech} className="chip-mini mono" style={{ "--j": j }}>
                <TechIcon name={tech} size={12} />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Magnetic strength={0.35}>
            <Link to={`/work/${project.slug}`} className="btn btn-sm group/cta">
              Case study
              <ArrowRight
                size={14}
                className="transition-transform duration-(--dur-2) group-hover/cta:translate-x-0.5"
              />
            </Link>
          </Magnetic>
          <Magnetic strength={0.35}>
            <button
              type="button"
              onClick={onQuickView}
              aria-haspopup="dialog"
              className="btn btn-ghost btn-sm"
            >
              <Eye size={14} />
              Quick view
            </button>
          </Magnetic>
        </div>
      </div>

      {wide && <Shot project={project} />}
    </Surface>
  );
}

// Live site, source and prototype, for whichever of them the project has.
function OutLinks({ project }) {
  return (
    <>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-sm"
        >
          Live site
          <ExternalLink size={14} />
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-ghost btn-sm"
      >
        <Github size={14} />
        Source
      </a>
      {/* "Prototype", not "Figma" — the mark already says Figma, and the
          link is a /proto/ URL, so the word can carry what it opens. */}
      {project.figma && (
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
      )}
    </>
  );
}

// The project at a glance, without leaving the page: screenshot, what it is,
// the role, the stack and every link out. A native <dialog> opened with
// showModal(), so focus is held inside, Escape closes it and focus goes back
// to the button that opened it. The page's smooth scroll is paused while it
// is up, and data-lenis-prevent lets the dialog scroll on its own.
function QuickView({ project, onClose }) {
  const ref = useRef(null);
  // Kept after closing so the content doesn't vanish mid fade-out.
  const [shown, setShown] = useState(project);
  if (project && project !== shown) setShown(project);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      pauseScroll(true);
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const p = shown;

  return (
    <dialog
      ref={ref}
      data-lenis-prevent
      aria-labelledby="quick-view-title"
      onClose={() => {
        pauseScroll(false);
        onClose();
      }}
      // A click on the dimmed area outside the panel lands on the dialog
      // itself; one inside lands on the panel or its content.
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      className="quick-view"
    >
      {p && (
        <div className="quick-panel card">
          <div className="relative">
            {p.images?.[0] && (
              <img
                src={p.images[0]}
                alt={`${p.title} screenshot`}
                className="aspect-video w-full rounded-xl border border-line object-cover object-top"
              />
            )}
            <button
              type="button"
              onClick={() => ref.current.close()}
              aria-label="Close quick view"
              className="quick-close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-2 pt-5 sm:p-3 sm:pt-6">
            <p className="mono text-[11px] text-ink-3">
              {p.year} · {p.tagline}
            </p>
            <h3 id="quick-view-title" className="display mt-2 text-2xl">
              {p.title}
            </h3>
            <p className="mt-3 text-[13px] leading-relaxed text-ink-2">
              {p.description}
            </p>

            {(p.role || p.shipped) && (
              <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-line pt-4">
                {p.role && (
                  <>
                    <dt className="mono text-[10px] uppercase tracking-[0.07em] text-ink-3">
                      Role
                    </dt>
                    <dd className="text-[12px] leading-snug text-ink-2">
                      {p.role}
                    </dd>
                  </>
                )}
                {p.shipped && (
                  <>
                    <dt className="mono text-[10px] uppercase tracking-[0.07em] text-ink-3">
                      Shipped
                    </dt>
                    <dd className="text-[12px] leading-snug text-ink-2">
                      {p.shipped}
                    </dd>
                  </>
                )}
              </dl>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.tech.map((tech) => (
                <span key={tech} className="chip-mini mono">
                  <TechIcon name={tech} size={12} />
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                to={`/work/${p.slug}`}
                onClick={() => ref.current.close()}
                className="btn btn-sm group/cta"
              >
                Read the case study
                <ArrowRight
                  size={14}
                  className="transition-transform duration-(--dur-2) group-hover/cta:translate-x-0.5"
                />
              </Link>
              <OutLinks project={p} />
            </div>
          </div>
        </div>
      )}
    </dialog>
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
//
// The frame is also the shared element between this card and the case study
// page (layoutId): clicking through, the screenshot travels from here into the
// page's header. It is a link for the mouse only. Keyboard and screen reader
// users get the "Case study" button, so the same destination isn't announced
// twice per card.
//
// With more than one screenshot, they crossfade while the card is on screen.
// Opacity only, held for loop.crossfade seconds each, and not at all under
// reduced motion. Whichever one is showing goes along to the case study, so
// the picture you clicked is the picture that arrives.
function Shot({ project, className = "" }) {
  const images = project.images ?? [];
  const ref = useRef(null);
  const onScreen = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const cycles = images.length > 1 && onScreen && !reduced;

  useEffect(() => {
    if (!cycles) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % images.length),
      loop.crossfade * 1000
    );
    return () => clearInterval(id);
  }, [cycles, images.length]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <Link
        to={`/work/${project.slug}`}
        state={{ shot: active }}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor="view"
        className="block"
      >
        <m.div
          layoutId={`shot-${project.slug}`}
          style={{ borderRadius: 12 }}
          className="shot-frame relative aspect-video w-full overflow-hidden border bg-card-2"
        >
          {images.length ? (
            images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={i === 0 ? `${project.title} screenshot` : ""}
                loading="lazy"
                decoding="async"
                className={`shot-img absolute inset-0 h-full w-full object-cover object-top ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))
          ) : (
            <div className="grid h-full w-full place-items-center">
              <span className="display text-xl text-ink-3">{project.title}</span>
            </div>
          )}
        </m.div>
      </Link>
    </div>
  );
}

const PROFILES = [
  {
    href: site.github,
    logo: <Github size={19} style={{ color: "var(--ink)" }} />,
    eyebrow: "Code",
    title: "See everything on GitHub",
    brand: "github",
  },
  {
    href: site.figma,
    logo: <FigmaLogo size={21} />,
    eyebrow: "Design",
    title: "See my design work on Figma",
    brand: "figma",
  },
  {
    href: site.linkedin,
    logo: <Linkedin size={19} style={{ color: "#0A66C2" }} />,
    eyebrow: "Profile",
    title: "Connect with me on LinkedIn",
    handle: site.name,
    brand: "linkedin",
  },
  {
    href: site.dribbble,
    logo: <Dribbble size={19} style={{ color: "#EA4C89" }} />,
    eyebrow: "Shots",
    title: "Browse my shots on Dribbble",
    brand: "dribbble",
  },
];

// "https://www.figma.com/@ajaydesigns" -> "@ajaydesigns". Derived from the URL
// rather than stored again in site.js, so the two can never drift apart.
const handleOf = (url) => {
  const last = url.split("/").filter(Boolean).pop();
  return last.startsWith("@") ? last : "@" + last;
};

// Link out to a profile — one shape for all four so the row reads as a set.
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
      tilt
      className="card shine group relative flex h-full flex-col justify-between gap-6 overflow-hidden p-6 sm:gap-10 sm:p-8"
    >
      {brand && <BrandWash brand={brand} />}

      <div className="relative flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-line bg-card-2">
          {logo}
        </span>
        <span>
          <span className="mono block text-[11px] text-ink-3">{eyebrow}</span>
          <span className="block text-[12px] font-semibold tracking-tight">
            {handle || handleOf(href)}
          </span>
        </span>
        {brand && <Swatches brand={brand} className="ml-auto" />}
      </div>

      <div className="relative flex items-end justify-between gap-6">
        <span className="display text-lg sm:text-xl">{title}</span>
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-btn text-btn-ink">
          <ArrowUpRight
            size={20}
            className="transition-transform duration-(--dur-2) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>
    </Surface>
  );
}
