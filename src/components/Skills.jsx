import { MousePointer2 } from "lucide-react";
import BrandWash, { Swatches } from "./BrandWash";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import TechIcon from "./TechIcon";
import TechRing from "./TechRing";
import { techFor } from "../data/tech";
import { marquee, skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section-glow section-glow--skills px-4">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolkit"
          title="What I work with"
          subtitle="What I reach for on most projects — interfaces designed in Figma, built out in React, with enough backend to wire them up."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 90}>
              {/* The wash is the same one the profile cards carry, in the hue of
                  whatever the group leads with — so the three cards read as a
                  set of three families rather than three identical greys, and
                  the swatch row says which family before the list is read. */}
              <Surface className="card group/card relative h-full overflow-hidden p-8">
                <BrandWash brand={group.brand} />

                <div className="relative">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-[15px] font-semibold">{group.title}</h3>
                    <div className="flex items-center gap-3">
                      <Swatches brand={group.brand} />
                      <span className="mono text-[11px] text-ink-3">
                        {String(group.items.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        // Hands the tool's own colour to the dash below. Cards
                        // with no mark fall back in CSS, not here.
                        style={{ "--row": techFor(item)?.color }}
                        className="group flex items-center gap-3 border-b border-line pb-3 text-[13px] text-ink-2 transition-colors last:border-0 last:pb-0 hover:text-ink"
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

        {/* Spinning 3D ring of the same tech list */}
        <Reveal delay={120} className="mt-4">
          <div className="card overflow-hidden py-8">
            <div className="flex flex-wrap items-end justify-between gap-3 px-8">
              <h3 className="display text-lg sm:text-xl">
                The whole toolkit,
                <br />
                in the round.
              </h3>
              <p className="flex items-center gap-2 text-[12px] text-ink-3">
                <MousePointer2 size={13} />
                Drag to spin it
              </p>
            </div>

            <TechRing items={marquee} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
