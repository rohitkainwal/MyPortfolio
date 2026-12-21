// Heading lines that slide up out of a mask when their Reveal shows, one
// after another (.line-mask in index.css). Each line is its own block, so
// this replaces a <br /> between lines.
export default function MaskLines({ lines }) {
  return lines.map((line, l) => (
    <span key={l} className="line-mask">
      <span style={{ "--l": l }}>{line}</span>
    </span>
  ));
}
