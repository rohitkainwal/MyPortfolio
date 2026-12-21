import { useEffect, useState } from "react";
import { House, LayoutGrid, Workflow, User, MessageCircle } from "lucide-react";
import { scrollToTop } from "../hooks/useSmoothScroll";

// The phone's way around the page, like an app: a glass tab bar fixed to
// the bottom of the screen, in thumb reach. Shown below 640px only (see
// .tabbar in index.css); wider screens have the navbar's links.
//
// The active tab follows the section on screen. <Navbar /> already works
// that out and writes it to <html data-sec>, so this watches that attribute
// rather than running a second set of observers.
const TABS = [
  { id: "home", label: "Home", Icon: House },
  { id: "projects", label: "Work", Icon: LayoutGrid },
  { id: "process", label: "Process", Icon: Workflow },
  { id: "about", label: "About", Icon: User },
  { id: "contact", label: "Contact", Icon: MessageCircle },
];

export default function TabBar() {
  const [section, setSection] = useState("home");
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const read = () => setSection(root.dataset.sec || "home");
    read();
    const watcher = new MutationObserver(read);
    watcher.observe(root, { attributes: true, attributeFilter: ["data-sec"] });

    // The footer is not one of the navbar's sections, but it is where the
    // page asks you to get in touch, so Contact stays lit over it.
    const footer = document.querySelector("footer");
    const seen = new IntersectionObserver(
      ([entry]) => setAtFooter(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (footer) seen.observe(footer);

    return () => {
      watcher.disconnect();
      seen.disconnect();
    };
  }, []);

  const active = atFooter ? "contact" : section;

  return (
    <nav aria-label="Sections" className="tabbar card glass">
      {TABS.map((tab) => {
        const { id, label } = tab;
        // Read in the body, not destructured in the parameter: a param used
        // only in JSX trips no-unused-vars (same as <Footer />).
        const Icon = tab.Icon;
        const on = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            onClick={(e) => {
              // Home is the top of the page, not the hero's top edge, which
              // sits under the navbar.
              if (id !== "home") return;
              e.preventDefault();
              scrollToTop();
            }}
            aria-current={on ? "true" : undefined}
            className={`tab ${on ? "is-active" : ""}`}
          >
            <span className="tab-icon">
              <Icon size={19} strokeWidth={on ? 2.2 : 1.8} />
            </span>
            <span className="tab-label">{label}</span>
          </a>
        );
      })}
    </nav>
  );
}
