import Reveal from "./Reveal";
import { site } from "../data/site";

// Full-bleed accent band under the hero. It is the only block of solid colour
// on the page, and it carries one sentence at display size with nothing
// competing — which is what makes it land as a statement rather than read as
// another card in the stack.
export default function Statement() {
  return (
    <section className="section-glow section-glow--statement px-4">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="display display-statement rounded-card bg-accent px-8 py-12 text-accent-ink md:px-12 md:py-16">
            {site.statement}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
