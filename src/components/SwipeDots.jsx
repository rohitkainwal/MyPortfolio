import { useEffect, useState } from "react";

// Page dots under a swipe row (.swipe in index.css): which card you are on,
// as on an app's carousel. Phones only; above 640px the row is a grid again
// and the dots are hidden. Decorative, so out of the accessibility tree:
// every card in the row is still reachable in order.
export default function SwipeDots({ target, count }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      setActive(max > 0 ? Math.round((el.scrollLeft / max) * (count - 1)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [target, count]);

  if (count < 2) return null;

  return (
    <div aria-hidden="true" className="swipe-dots">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className={i === active ? "is-on" : ""} />
      ))}
    </div>
  );
}
