import { techFor } from "../data/tech";

// The colour rides on a wrapper rather than each library's `color` prop. Both
// icon libraries paint from currentColor, and a wrapper takes a CSS variable —
// a presentation attribute like stroke="var(--ink)" would not resolve.
export default function TechIcon({ name, size = 16 }) {
  const entry = techFor(name);
  if (!entry) return null;

  const { Icon, color } = entry;
  return (
    <span className="tech-icon" style={{ color }}>
      <Icon size={size} aria-hidden="true" focusable="false" />
    </span>
  );
}
