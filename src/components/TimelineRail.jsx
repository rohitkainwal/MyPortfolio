import { useEffect, useRef } from "react";

// The experience timeline, with its rail drawn in as the page scrolls past it.
// The faint rail from .timeline::before is always there; this lays a darker
// line over it whose scaleY follows how far the timeline has come up the
// screen. One passive scroll listener, attached only while the timeline is
// on screen, writing a single CSS variable.
export default function TimelineRail({ className = "", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top of the timeline reaches 85% down the screen, 1 when
      // its bottom reaches 60% down.
      const start = vh * 0.85;
      const end = vh * 0.6;
      const progress = (start - box.top) / (box.height + start - end);
      el.style.setProperty("--draw", Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
      } else {
        update();
        window.removeEventListener("scroll", onScroll);
      }
    });
    watcher.observe(el);

    return () => {
      watcher.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      <span aria-hidden="true" className="tl-draw" />
      {children}
    </div>
  );
}
