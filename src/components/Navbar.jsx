import { useEffect, useRef, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import ScrollProgress from "./ScrollProgress";
import Magnetic from "./Magnetic";
import FigmaLogo from "./FigmaLogo";
import useDarkMode from "../hooks/useDarkMode";
import { site } from "../data/site";

const links = [
  { label: "Work", id: "projects" },
  { label: "Process", id: "process" },
  { label: "Skills", id: "skills" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar() {
  const { isDark, toggle } = useDarkMode();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const listRef = useRef(null);
  const indicatorRef = useRef(null);

  // Highlight the section currently in the middle of the screen.
  useEffect(() => {
    const ids = ["home", ...links.map((l) => l.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        setActive(visible.target.id);
        // Written to <html> rather than kept in state and handed down: the
        // scroll-progress bar takes the same hue and is not inside this
        // component, and the theme toggle already writes there.
        document.documentElement.dataset.sec = visible.target.id;
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.3, 0.6, 1] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.sec;
    };
  }, []);

  // Slide the pill behind whichever link is active. Measuring beats animating
  // per-link backgrounds — one element moves, so it can glide between them.
  useEffect(() => {
    const place = () => {
      const indicator = indicatorRef.current;
      const el = listRef.current?.querySelector(`[data-id="${active}"]`);
      if (!indicator) return;

      if (!el) {
        indicator.style.setProperty("--nav-o", "0");
        return;
      }
      indicator.style.setProperty("--nav-x", `${el.offsetLeft}px`);
      indicator.style.setProperty("--nav-w", `${el.offsetWidth}px`);
      indicator.style.setProperty("--nav-o", "1");
    };

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Lift the bar off the page once you've scrolled past the hero's top edge.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key ==="Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <ScrollProgress />

      <header className="app-header fixed top-4 inset-x-0 z-50 px-4">
        <nav
          className={`card glass nav-tint mx-auto max-w-5xl px-3 py-2.5 transition-all duration-500 ${
            scrolled ? "max-w-4xl is-lifted" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="group flex items-center gap-2.5 pl-2">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-btn text-[11px] font-semibold text-btn-ink transition-transform duration-500 group-hover:rotate-360">
                {site.initials}
              </span>
              <span className="text-[12px] font-semibold tracking-[0.04em]">
                {site.brand}
              </span>
            </a>

            <div ref={listRef} className="relative hidden items-center gap-1 md:flex">
              <span ref={indicatorRef} aria-hidden="true" className="nav-indicator" />
              {links.map((link) => (
                <a
                  key={link.id}
                  data-id={link.id}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`nav-tab px-4 py-2 text-[13px] ${
                    active === link.id ? "is-active" : ""
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {/* Design work is one click away from every scroll position. */}
              <Magnetic strength={0.35}>
                <a
                  href={site.figma}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Figma profile"
                  title="Figma profile"
                  className="grid h-9 w-9 place-items-center rounded-full transition-[background-color,scale] duration-300 hover:scale-110 hover:bg-card-2"
                >
                  <FigmaLogo size={16} />
                </a>
              </Magnetic>

              <button
                onClick={toggle}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="rounded-full p-2.5 text-ink-2 transition-all duration-500 hover:rotate-45 hover:bg-card-2 hover:text-ink"
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>

              {/* The hidden/visible switch sits on its own wrapper: putting it
                  on <Magnetic> would collide with the wrapper's inline-flex. */}
              <div className="hidden sm:block">
                <Magnetic strength={0.35}>
                  <a href="#contact" className="btn btn-sm">
                    Book a call
                  </a>
                </Magnetic>
              </div>

              <button
                onClick={() => setOpen(!open)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                // Phones have the tab bar instead (<TabBar />), so the menu
                // is only for the 640-767px band in between.
                className="hidden rounded-full p-2.5 text-ink-2 transition-colors hover:bg-card-2 hover:text-ink sm:block md:hidden"
              >
                {open ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>

          {open && (
            <div className="menu-in mt-2 space-y-1 border-t border-line pt-2 md:hidden">
              {links.map((link, i) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  style={{ "--i": i }}
                  aria-current={active === link.id ? "true" : undefined}
                  className={`menu-item flex items-center justify-between rounded-2xl px-4 py-3 text-ink-2 transition-colors hover:bg-card-2 hover:text-ink ${
                    active === link.id ? "is-active" : ""
                  }`}
                >
                  {link.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}

              <a
                href={site.figma}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                style={{ "--i": links.length }}
                className="menu-item flex items-center justify-between rounded-2xl px-4 py-3 text-ink-2 transition-colors hover:bg-card-2 hover:text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <FigmaLogo size={15} />
                  Figma
                </span>
                <ArrowUpRight size={16} />
              </a>

              {/* The one call to action, at the end of the menu where the
                  thumb already is. */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                style={{ "--i": links.length + 1 }}
                className="menu-item btn mt-2 w-full"
              >
                Book a call
              </a>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
