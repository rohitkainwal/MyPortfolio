// Every card on the page routes through here. It sets the .surface treatment:
// relative positioning plus a small lift on hover. `tilt` opts a card into
// the desktop lean as well (see hooks/useTilt.js). It is opt-in rather than on
// every card because a lean on a wide block of text reads as the text
// sliding, which is the thing an earlier, stronger version was dropped for.
export default function Surface({
  as,
  tilt = false,
  className = "",
  children,
  ...props
}) {
  // Assigned in the body rather than destructured with a default: there's no
  // eslint-plugin-react here, so JSX-only usage of a parameter reads as unused.
  const Tag = as || "div";

  return (
    <Tag
      className={`surface ${className}`}
      data-tilt={tilt ? "" : undefined}
      {...props}
    >
      {children}
    </Tag>
  );
}
