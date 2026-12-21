import { useEffect, useRef } from "react";
import { Link } from "../lib/router";
import { useLocation } from "../lib/location";
import {
  m,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import ScrollProgress from "../components/ScrollProgress";
import Surface from "../components/Surface";
import Magnetic from "../components/Magnetic";
import Reveal from "../components/Reveal";
import FigmaLogo from "../components/FigmaLogo";
import TechIcon from "../components/TechIcon";
import BrandWash from "../components/BrandWash";
import { projectBySlug, projects } from "../data/Projects";
import { brands } from "../data/brands";
import { site } from "../data/site";
import { fadeUp, staggerGroup } from "../lib/motion";
import useSeo from "../hooks/useSeo";

// One page per project, at /work/<slug>. Everything on it comes from
// data/Projects.js; a project with a `story` gets the longer write-up, one
// without gets the facts and the screenshots and nothing padded out.
//
// The cover image is the same element as the screenshot on the project card
// (layoutId), so clicking through, the picture travels from the card into
// this header. Further screenshots are uncovered as they scroll into view.
export default function CaseStudy({ slug }) {
  const { state, key } = useLocation();
  // "default" is the location a visit starts on; anything else was reached
  // by a link or the back button.
  const arrived = key !== "default";
  const project = projectBySlug(slug);
  const headingRef = useRef(null);

  // Its own title, description and address in search results.
  useSeo({
    title: project && `${project.title} — UI/UX case study | ${site.name}`,
    description:
      project && (project.story?.summary || `${project.tagline}. ${project.description}`),
    path: project && `/work/${project.slug}`,
  });

  useEffect(() => {
    if (!project) return;
    // After a navigation, start keyboard and screen reader users at the top
    // of the new page rather than on a link that no longer exists. Not on a
    // fresh load, where the browser already starts at the top.
    if (arrived) headingRef.current?.focus({ preventScroll: true });
  }, [project, arrived]);

  if (!project) return <Missing />;

  const images = project.images ?? [];
  // Open on whichever screenshot the card was showing when it was clicked.
  const cover = images[state?.shot] ?? images[0];
  const gallery = images.filter((src) => src !== cover);
  const number = projects.indexOf(project);
  const next = projects[(number + 1) % projects.length];
  const brandHue = project.brand ? brands[project.brand][2] : null;
  const { story } = project;

  return (
    <>
      <ScrollProgress />

      <header className="px-4 pt-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link
            to="/"
            className="btn btn-ghost btn-sm group/back bg-card"
          >
            <ArrowLeft
              size={14}
              className="transition-transform duration-(--dur-2) group-hover/back:-translate-x-0.5"
            />
            All work
          </Link>
          <span className="mono text-[11px] text-ink-3">
            Case study {String(number + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </div>
      </header>

      <main id="main" className="px-4 pb-24 pt-6">
        <article
          className="mx-auto max-w-5xl space-y-4"
          style={brandHue ? { "--brand": brandHue } : undefined}
        >
          {/* Intro */}
          <Surface className="card relative overflow-hidden p-8 md:p-11">
            {project.brand && <BrandWash brand={project.brand} />}
            <m.div
              className="relative"
              variants={staggerGroup}
              initial="hidden"
              animate="show"
            >
              <m.p variants={fadeUp} data-reveal="" className="mono text-[11px] text-ink-3">
                {String(number + 1).padStart(2, "0")} — {project.year}
              </m.p>
              <m.h1
                ref={headingRef}
                tabIndex={-1}
                variants={fadeUp}
                data-reveal=""
                className="cs-title display display-section mt-3"
              >
                {project.title}
              </m.h1>
              {project.tagline && (
                <m.p variants={fadeUp} data-reveal="" className="mt-2 text-[13px] text-ink-3">
                  {project.tagline}
                </m.p>
              )}
              <m.p
                variants={fadeUp}
                data-reveal=""
                className="mt-5 max-w-2xl text-[14px] leading-relaxed text-ink-2"
              >
                {story?.summary ?? project.description}
              </m.p>
              <m.div variants={fadeUp} data-reveal="" className="mt-7 flex flex-wrap gap-2">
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
              </m.div>
            </m.div>
          </Surface>

          {/* Cover: the card's screenshot, arrived. */}
          {cover && (
            <div className="card p-2.5">
              <m.div
                layoutId={`shot-${project.slug}`}
                style={{ borderRadius: 12 }}
                className="shot-frame relative aspect-video w-full overflow-hidden border bg-card-2"
              >
                <img
                  src={cover}
                  alt={`${project.title} screenshot`}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </m.div>
            </div>
          )}

          {/* The facts */}
          <Reveal>
            <dl className="grid gap-4 sm:grid-cols-3">
              <Fact label="Role">{project.role}</Fact>
              <Fact label="Shipped">{project.shipped}</Fact>
              <Fact label="Built with">
                <span className="mt-1 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span key={tech} className="chip-mini mono">
                      <TechIcon name={tech} size={12} />
                      {tech}
                    </span>
                  ))}
                </span>
              </Fact>
            </dl>
          </Reveal>

          {story?.problem && (
            <Reveal>
              <Surface className="card p-8 md:p-11">
                <h2 className="mono text-[11px] uppercase tracking-[0.07em] text-ink-3">
                  The problem
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ink-2">
                  {story.problem}
                </p>
                {story.question && (
                  <p className="display mt-8 max-w-2xl border-l-2 border-[var(--brand,var(--accent))] pl-5 text-lg leading-snug sm:text-xl">
                    {story.question}
                  </p>
                )}
              </Surface>
            </Reveal>
          )}

          {story?.decisions?.length > 0 && (
            <section aria-labelledby="decisions" className="space-y-4">
              <Reveal>
                <h2
                  id="decisions"
                  className="display px-2 pt-6 text-xl sm:text-2xl"
                >
                  Decisions that shaped it
                </h2>
              </Reveal>
              <div className="grid gap-4 md:grid-cols-3">
                {story.decisions.map((d, i) => (
                  <Reveal key={d.title} index={i} className="h-full">
                    <Surface tilt className="card h-full p-7">
                      <span className="mono text-[11px] text-ink-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-3 text-[15px] font-semibold leading-snug">
                        {d.title}
                      </h3>
                      <p className="mt-3 text-[13px] leading-relaxed text-ink-2">
                        {d.why}
                      </p>
                      {d.tradeoff && (
                        <p className="mt-4 border-t border-line pt-4 text-[12px] leading-relaxed text-ink-3">
                          <span className="mono uppercase tracking-[0.07em]">
                            Trade-off ·{" "}
                          </span>
                          {d.tradeoff}
                        </p>
                      )}
                    </Surface>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {gallery.map((src, i) => (
            <div key={src} className="card p-2.5">
              <WipeImage
                src={src}
                alt={`${project.title}, screen ${i + 2}`}
              />
            </div>
          ))}

          {/* Next project. Its screenshot is the shared element too, so
              moving on works the same way as arriving did. */}
          {next !== project && (
            <Link
              to={`/work/${next.slug}`}
              data-cursor="view"
              className="group block pt-8"
            >
              <Surface className="card grid items-center gap-6 p-2.5 md:grid-cols-2">
                <div className="p-5 md:p-8">
                  <span className="mono text-[11px] text-ink-3">
                    Next project
                  </span>
                  <span className="display mt-2 flex items-center gap-3 text-2xl">
                    {next.title}
                    <ArrowRight
                      size={20}
                      className="transition-transform duration-(--dur-2) group-hover:translate-x-1"
                    />
                  </span>
                  {next.tagline && (
                    <span className="mt-2 block text-[13px] text-ink-3">
                      {next.tagline}
                    </span>
                  )}
                </div>
                {next.images?.[0] && (
                  <m.div
                    layoutId={`shot-${next.slug}`}
                    style={{ borderRadius: 12 }}
                    className="shot-frame relative aspect-video w-full overflow-hidden border bg-card-2"
                  >
                    <WipeImage src={next.images[0]} alt="" bare />
                  </m.div>
                )}
              </Surface>
            </Link>
          )}
        </article>
      </main>
    </>
  );
}

function Fact({ label, children }) {
  return (
    <Surface className="card h-full p-6">
      <dt className="mono text-[10px] uppercase tracking-[0.07em] text-ink-3">
        {label}
      </dt>
      <dd className="mt-2 text-[13px] leading-snug text-ink-2">{children}</dd>
    </Surface>
  );
}

// A screenshot that is uncovered top to bottom as it scrolls up into view,
// tied to the scroll position rather than played once, so it moves exactly as
// fast as the reader does. The picture also settles from a hair larger. The
// clip-path is the second deliberate exception to transform-and-opacity-only
// (see DrawnIcon for the first). With reduced motion it is simply shown.
//
// `bare` drops the frame, for when the parent already is one.
function WipeImage({ src, alt, bare = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    // Done once the image's middle reaches the bottom of the screen. A later
    // end point would leave the last image on the page, which can't scroll
    // that far up, stuck half uncovered.
    offset: ["start end", "center end"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <div
      ref={ref}
      className={bare ? "absolute inset-0" : "wipe relative aspect-video w-full"}
    >
      <m.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        data-wipe=""
        style={reduced ? undefined : { clipPath, scale }}
        className="absolute inset-0 h-full w-full object-cover object-top"
      />
    </div>
  );
}

function Missing() {
  useSeo({ title: `Project not found | ${site.name}`, noindex: true });

  return (
    <main id="main" className="grid min-h-[70vh] place-items-center px-4">
      <div className="card max-w-md p-10 text-center">
        <h1 className="display text-2xl">That project isn&apos;t here.</h1>
        <p className="mt-3 text-[13px] text-ink-2">
          It may have moved. Everything that is here is on the home page.
        </p>
        <Link to="/" className="btn btn-sm mt-6">
          <ArrowLeft size={14} />
          All work
        </Link>
      </div>
    </main>
  );
}
