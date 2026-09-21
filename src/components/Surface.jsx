// Every card on the page routes through here. It sets the .surface treatment —
// relative positioning plus a small lift on hover — and nothing else. This used
// to drive a pointer-tracking 3D tilt with parallax layers inside it; at page
// scale that read as busy rather than polished, so the motion came out and the
// lift stayed.
export default function Surface({ as, className = "", children, ...props }) {
  // Assigned in the body rather than destructured with a default: there's no
  // eslint-plugin-react here, so JSX-only usage of a parameter reads as unused.
  const Tag = as || "div";

  return (
    <Tag className={`surface ${className}`} {...props}>
      {children}
    </Tag>
  );
}
