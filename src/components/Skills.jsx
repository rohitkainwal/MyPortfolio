import { useRef } from "react";
import BrandWash, { Swatches } from "./BrandWash";
import SwipeDots from "./SwipeDots";
import DrawnIcon from "./DrawnIcon";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import TechIcon from "./TechIcon";
import { techFor } from "../data/tech";
import { skills } from "../data/site";

export default function Skills() {
  const row = useRef(null);

  return (
    <section id="skills" className="section-glow section-glow--skills px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolkit"
          title="What I work with"
          subtitle="Designed in Figma, built in React, wired up with Node."
        />

        <div ref={row} className="swipe grid gap-4 md:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} index={i}>
              {/* The wash is the same one the profile cards carry, in the hue of
                  whatever the group leads with — so the three cards read as a
                  set of three families rather than three identical greys, and
                  the swatch row says which family before the list is read. */}
              <Surface tilt className="card group/card relative h-full overflow-hidden p-8">
                <BrandWash brand={group.brand} />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="flex items-center gap-3 text-[15px] font-semibold">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-card-2 text-ink-2">
                        <DrawnIcon kind={group.brand} />
                      </span>
                      {group.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <Swatches brand={group.brand} />
                      <span className="mono text-[11px] text-ink-3">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <ul className="stagger mt-6 space-y-3">
                    {group.items.map((item, j) => (
                      <li
                        key={item}
                        // Hands the tool's own colour to the dash below. Cards
                        // with no mark fall back in CSS, not here.
                        style={{ "--row": techFor(item)?.color, "--j": j }}
                        className="skill-row group flex items-center gap-3 border-b border-line pb-3 text-[13px] text-ink-2 transition-colors last:border-0 last:pb-0 hover:text-ink"
                      >
                        <TechIcon name={item} size={15} />
                        <span className="transition-transform duration-300 group-hover:translate-x-1">
                          {item}
                        </span>
                        <span className="skill-dash ml-auto" />
                      </li>
                    ))}
                  </ul>
                </div>
              </Surface>
            </Reveal>
          ))}
        </div>
        <SwipeDots target={row} count={skills.length} />

      </div>
    </section>
  );
}
