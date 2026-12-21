import Reveal from "./Reveal";
import Surface from "./Surface";
import MaskLines from "./MaskLines";

export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="mb-4">
      <Surface className="section-head bloom-corner card p-8 md:p-11">
        {/* The rule carries the eyebrow out to the card's edge. This card is
            wide and its content is all left-aligned, so the top right was
            reading as a gap rather than as space. */}
        <div className="flex items-center gap-5">
          {eyebrow && (
            <span className="chip">
              <span className="chip-dot" />
              {eyebrow}
            </span>
          )}
          <span aria-hidden="true" className="head-rule" />
        </div>

        <h2 className="display display-section mt-5">
          <MaskLines lines={[title]} />
        </h2>
        {subtitle && (
          <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-ink-2">
            {subtitle}
          </p>
        )}
      </Surface>
    </Reveal>
  );
}
