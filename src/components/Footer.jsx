import { useEffect, useState } from "react";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import MaskLines from "./MaskLines";
import TechIcon from "./TechIcon";
import useLocalTime from "../hooks/useLocalTime";
import { scrollToTop } from "../hooks/useSmoothScroll";
import { socials } from "../data/socials";
import { site } from "../data/site";

const links = [
  { label: "Work", id: "projects" },
  { label: "Process", id: "process" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const now = useLocalTime(site.timeZone);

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
          <Reveal className="bloom-corner card relative overflow-hidden p-8 md:p-11">
            {/* The page's last word: one more way into a conversation, for
                anyone who scrolled past the contact form. */}
            <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end">
              <div>
                <span className="chip">
                  <span className="chip-dot" />
                  Available for work
                </span>
                <h2 className="display mt-4 text-3xl sm:text-4xl">
                  <MaskLines lines={["Have a project", "in mind?"]} />
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Magnetic>
                  <a href="#contact" className="btn">
                    Book a call
                    <ArrowUpRight size={16} />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a href={`mailto:${site.email}`} className="btn btn-ghost">
                    Email me
                  </a>
                </Magnetic>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 lg:grid-cols-[1.4fr_0.8fr_1.3fr_1.3fr]">
              <div className="col-span-2 lg:col-span-1">
                <a href="#home" className="group flex w-fit items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-btn text-xs font-semibold text-btn-ink transition-transform duration-500 group-hover:rotate-360">
                    {site.initials}
                  </span>
                  <span className="text-[12px] font-semibold tracking-[0.04em]">
                    {site.brand}
                  </span>
                </a>
                <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-ink-2">
                  {site.role} — designing in Figma, building in React.
                </p>
                <p className="mono mt-3 flex items-center gap-1.5 text-[11px] text-ink-3">
                  <MapPin size={12} />
                  {site.location} · {now} {site.timeZoneLabel}
                </p>
              </div>

              <nav aria-label="Footer">
                <p className="foot-label">Navigate</p>
                <ul className="mt-4 space-y-2.5">
                  {links.map((link) => (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className="foot-link text-[13px] text-ink-2 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                <p className="foot-label">Connect</p>
                {/* Same set as the hero, from data/socials.js. */}
                <div className="mt-4 flex flex-wrap gap-2">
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

              <div className="col-span-2 lg:col-span-1">
                <p className="foot-label">Contact</p>
                <ul className="mt-4 space-y-2.5 text-[13px] text-ink-2">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="foot-link inline-flex items-center gap-2 break-all transition-colors hover:text-ink"
                    >
                      <Mail size={14} className="shrink-0 text-accent" />
                      {site.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.phoneHref}
                      className="foot-link inline-flex items-center gap-2 transition-colors hover:text-ink"
                    >
                      <Phone size={14} className="shrink-0 text-accent" />
                      {site.phone}
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* The name at display size, fading into the card. Decorative:
                the brand link above already says it. */}
            <p aria-hidden="true" className="foot-wordmark display">
              <MaskLines lines={[site.brand]} />
            </p>

            <div className="mono flex flex-col gap-3 border-t border-line pt-6 text-[11px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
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

              <button
                type="button"
                onClick={scrollToTop}
                className="foot-link group flex w-fit items-center gap-1.5 transition-colors hover:text-ink"
              >
                Back to top
                <ArrowUp
                  size={13}
                  className="transition-transform duration-(--dur-2) group-hover:-translate-y-0.5"
                />
              </button>
            </div>
          </Reveal>
        </div>
      </footer>

      {/* No <Magnetic> here: it drives `translate`, which is the same property
          Tailwind's translate-y-* utilities use to show and hide this. */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`group fixed bottom-6 right-6 z-40 grid h-12 w-12 max-sm:hidden place-items-center rounded-full bg-btn text-btn-ink shadow-lg transition-all duration-300 hover:scale-110 ${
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
