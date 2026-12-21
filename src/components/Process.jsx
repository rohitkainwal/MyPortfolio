import { Search, Target, Workflow, PenTool, Users, Rocket } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Surface from "./Surface";
import { process } from "../data/site";

const ICONS = {
  search: Search,
  target: Target,
  flow: Workflow,
  pen: PenTool,
  users: Users,
  rocket: Rocket,
};

// Where each step sits in the three-column grid on tablets, and which way
// its connector points to the next one. The path snakes: along the top row,
// down, and back along the bottom. Phones stack the steps; from 1024px they
// sit in one row (see .proc in index.css).
const PLACE = [
  { col: 1, row: 1, to: "right" },
  { col: 2, row: 1, to: "right" },
  { col: 3, row: 1, to: "down" },
  { col: 3, row: 2, to: "left" },
  { col: 2, row: 2, to: "left" },
  { col: 1, row: 2, to: null },
];

// The three stages, each with the grid columns its steps take up in the
// one-row layout: consecutive steps that share a phase make one bracket.
const PHASES = process.reduce((list, step, i) => {
  const last = list[list.length - 1];
  if (last && last.name === step.phase) last.end = i + 2;
  else list.push({ name: step.phase, start: i + 1, end: i + 2 });
  return list;
}, []);

export default function Process() {
  return (
    <section
      id="process"
      className="section-glow section-glow--process px-4"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Process"
          title="How I work"
          subtitle="Research to launch, in six steps."
        />

        {/* Brackets over the one-row layout, grouping the steps into their
            stages. Decorative: every card already names its stage. */}
        <Reveal className="proc-phases" >
          <div aria-hidden="true" className="proc-phases-grid">
            {PHASES.map((phase) => (
              <div
                key={phase.name}
                className="proc-phase"
                style={{ gridColumn: `${phase.start} / ${phase.end}` }}
              >
                <span className="proc-phase-label">
                  {phase.name}
                  <span className="text-ink-3">
                    {" "}
                    {String(phase.start).padStart(2, "0")}
                    {phase.end - phase.start > 1 &&
                      `–${String(phase.end - 1).padStart(2, "0")}`}
                  </span>
                </span>
                <span className="proc-phase-line" />
              </div>
            ))}
          </div>
        </Reveal>

        <ol className="proc">
          {process.map((step, i) => {
            const Icon = ICONS[step.icon];
            const place = PLACE[i];
            const last = i === process.length - 1;

            return (
              <li
                key={step.title}
                style={{ "--col": place.col, "--row": place.row, "--k": i }}
                className="proc-step"
              >
                <Reveal index={i} className="relative h-full">
                  <Surface tilt className="card proc-card relative flex h-full items-center gap-3 overflow-hidden p-4 lg:flex-col lg:items-start">
                    <span aria-hidden="true" className="proc-num display">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="proc-icon">
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                      {/* On wide screens the brackets above say the stage
                          and the large number says the step, so this line
                          is for the stacked and snake layouts only. */}
                      <p className="mono text-[10.5px] text-ink-3 lg:hidden">
                        {String(i + 1).padStart(2, "0")} · {step.phase}
                      </p>
                      <h3 className="display mt-0.5 text-[15px] lg:mt-0">{step.title}</h3>
                      <p className="mt-0.5 text-[12px] leading-snug text-ink-2">
                        {step.text}
                      </p>
                    </div>
                  </Surface>

                  {/* The connectors to the next step, one per layout (only one
                      shows at a time). Each carries a pulse that runs along
                      it in turn, so the steps read as one flow. Decorative;
                      the list order already says what comes next. */}
                  {!last && (
                    <>
                      <span aria-hidden="true" className="proc-link proc-link--stack">
                        <span className="proc-pulse" />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`proc-link proc-link--${place.to}`}
                      >
                        <span className="proc-pulse" />
                      </span>
                      <span aria-hidden="true" className="proc-link proc-link--row">
                        <span className="proc-pulse" />
                      </span>
                    </>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
