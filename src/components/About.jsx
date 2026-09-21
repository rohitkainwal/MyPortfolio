import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import { experience, site } from "../data/site";

export default function About() {
  return (
    <section
      id="about"
      className="section-glow section-glow--about px-4 pt-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 md:grid-cols-2">
          {/* Intro card */}
          <Reveal>
            <Surface className="bloom-corner card flex h-full flex-col justify-between gap-10 p-8 md:p-11">
              <div>
                <span className="chip">About me</span>
                <h2 className="display mt-5 text-2xl sm:text-3xl">
                  Wanna see
                  <br />
                  my experience?
                </h2>
                <p className="mt-6 max-w-md text-[13px] leading-relaxed text-ink-2">
                  I spent {site.years} years as a web designer before moving into
                  development, so I think about the interface and the API in the
                  same pass. I care about clean layouts, sensible components and
                  code that&apos;s easy to pick back up.
                </p>
              </div>

              <div className="w-fit">
                <Magnetic>
                  <a href="#contact" className="btn">
                    Book a call
                    <ArrowUpRight size={16} />
                  </a>
                </Magnetic>
              </div>
            </Surface>
          </Reveal>

          {/* Experience, as a timeline — the rail and nodes live in CSS, see
              .timeline. The open-ended role is found from the data rather than
              flagged in it, so nothing has to be edited when this one ends. */}
          <div className="timeline grid gap-4">
            {experience.map((job, i) => {
              const current = job.period.includes("Present");

              return (
                <Reveal key={job.period} delay={i * 100}>
                  <div className="tl-row h-full">
                    <span
                      aria-hidden="true"
                      className={`tl-node ${current ? "tl-node--live" : ""}`}
                    />
                    <Surface className="card shine h-full overflow-hidden p-8">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="text-[13px] text-ink-3">{job.org}</p>
                        {current && <span className="tl-now mono">Current</span>}
                      </div>
                      <h3 className="mt-3 text-base font-semibold">
                        {job.role}
                      </h3>
                      <p className="mono mt-1 text-[11px] text-ink-3">
                        {job.period}
                      </p>
                      <p className="mt-4 text-[13px] leading-relaxed text-ink-2">
                        {job.note}
                      </p>
                    </Surface>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
