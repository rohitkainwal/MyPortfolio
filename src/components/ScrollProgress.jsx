import { useEffect, useRef } from "react";

// Hairline reading-progress bar pinned to the very top of the viewport, above
// the floating nav pill. Scales a single element, so scrolling stays cheap.
export default function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      ref.current?.style.setProperty(
"transform",
        `scaleX(${Math.min(Math.max(progress, 0), 1)})`
      );
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div aria-hidden="true" className="scroll-progress">
      <span ref={ref} />
    </div>
  );
}
