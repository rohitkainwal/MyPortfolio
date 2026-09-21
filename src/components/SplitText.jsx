import { Fragment } from "react";

// Splits a line into characters that swing up into place in 3D, one after the
// next. Words stay whole so the line still wraps sensibly. The animated copy is
// hidden from assistive tech and paired with a plain-text one.
export default function SplitText({
  text,
  delay = 0,
  step = 24,
  className = "",
}) {
  const words = text.split(" ");
  let index = 0;

  return (
    <span className={`split ${className}`}>
      <span className="sr-only">{text}</span>

      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={`${word}-${w}`}>
            <span className="split-word">
              {[...word].map((char, c) => (
                <span
                  key={c}
                  className="split-char"
                  style={{ "--d": `${delay + step * index++}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
            {w < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </span>
  );
}
