import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Reveal from "./Reveal";
import TechIcon from "./TechIcon";
import { scrollToTop } from "../hooks/useSmoothScroll";
import { socials } from "../data/socials";
import { site } from "../data/site";

const links = [
  { label: "Work", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="section-glow section-glow--footer px-4 pb-4">
        <div className="mx-auto max-w-6xl">
          <Reveal className="bloom-corner card p-8 md:p-11">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <a href="#home" className="group flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-btn text-xs font-semibold text-btn-ink transition-transform duration-500 group-hover:rotate-360">
                  {site.initials}
                </span>
                <span className="text-[12px] font-semibold tracking-[0.04em]">
                  {site.brand}
                </span>
              </a>

              <nav className="flex flex-wrap gap-x-6 gap-y-2">
                {links.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    className="foot-link text-[13px] text-ink-2 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Same set as the hero, from data/socials.js. The address moved
                  down to the bottom bar to make room — it is still here, as
                  the mail icon at the end of this row. */}
              <div className="flex items-center gap-2">
                {socials.map((social) => {
                  // Assigned in the body, not destructured in the parameter —
                  // no-unused-vars ignores capitalised *variables* here, but a
                  // param used only in JSX still reads as unused. Same reason
                  // <Surface /> does it this way.
                  const Icon = social.Icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      style={{ color: social.color }}
                      className="foot-social grid h-9 w-9 place-items-center rounded-full border border-line bg-card-2"
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="mono mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                <span>
                  © {new Date().getFullYear()} {site.name}.
                </span>
                <span className="flex items-center gap-1.5">
                  Built with
                  <TechIcon name="React" size={13} />
                  React
                  <span aria-hidden="true">&amp;</span>
                  <TechIcon name="Tailwind CSS" size={13} />
                  Tailwind.
                </span>
              </p>

              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-ink"
                >
                  {site.email}
                </a>
                <span aria-hidden="true" className="text-line">
                  ·
                </span>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-ink"
                >
                  {site.phone}
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </footer>

      {/* No <Magnetic> here: it drives `translate`, which is the same property
          Tailwind's translate-y-* utilities use to show and hide this. */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`group fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-btn text-btn-ink shadow-lg transition-all duration-300 hover:scale-110 ${
          showTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ArrowUp
          size={18}
          className="transition-transform duration-300 group-hover:-translate-y-0.5"
        />
      </button>
    </>
  );
}
