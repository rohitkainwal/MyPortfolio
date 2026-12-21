import Reveal from "./Reveal";
import { site } from "../data/site";

// The one-line positioning statement under the hero. A light glass card with
// the sentence in ink and only its key words in the red, so it reads as a
// pull quote rather than a solid block of colour. Each word lights up a beat
// after the last once the card is in view (.word in index.css).
const KEY = new Set(site.statementKeywords);
const clean = (word) => word.toLowerCase().replace(/[^a-z]/g, "");

export default function Statement() {
  return (
    <section className="section-glow section-glow--statement px-4">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <figure className="card statement-card">
            <span aria-hidden="true" className="statement-mark display">
              &ldquo;
            </span>
            <blockquote className="display display-statement">
              {site.statement.split(" ").map((word, w) => (
                <span
                  key={w}
                  className={`word ${KEY.has(clean(word)) ? "word--key" : ""}`}
                  style={{ "--w": w }}
                >
                  {word}{" "}
                </span>
              ))}
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
