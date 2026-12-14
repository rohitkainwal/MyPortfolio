import { useEffect, useMemo, useRef, useState } from "react";
import TechIcon from "./TechIcon";
import { techTints } from "../data/tech";

// Chips orbiting an ellipse. Positions are computed in 3D — depth drives scale,
// opacity and paint order — but each chip stays facing the viewer rather than
// being rotated onto the face of a cylinder. Rotating them looks more literally
// 3D for about a second, until you notice half the ring is edge-on slivers and
// the back half is mirrored text.
//
// Drag it and it follows your pointer, then eases back to the idle spin.

const IDLE_SPEED = 0.18; // degrees per frame
const DRAG_SCALE = 0.45; // pointer px -> degrees
const LIFT = 42; // px of vertical squash; this is what makes it an ellipse

// How sharply the wash favours the chip at the front, as an exponent on how
// square-on each one is. This has to be high. The chip's two neighbours sit
// only 36 degrees off, so at low exponents they outvote it and every hue
// blends to the same olive — at 3, JavaScript at the front lands on #b4ac54
// rather than yellow. At 12 the leader holds ~86% of the blend, which reads as
// its own brand colour while neighbours still bleed in on the way round, so the
// wash travels between stops instead of snapping.
const TINT_FOCUS = 12;
// Written straight to a custom property each frame, so round hard: an unrounded
// value repaints a full-card gradient on every one. Steps of 4 are invisible
// across a wash this soft and cut the writes to a handful per revolution.
const TINT_STEP = 4;

// Below this the ring shows every other chip. Ten of them sit 36 degrees apart,
// which on a phone-width ellipse puts neighbours closer together than a chip is
// wide — they stop reading as depth and start reading as a pile. Five at 72
// degrees clear each other, and the three skills cards above the ring already
// list every tool in full.
const NARROW = "(max-width: 639px)";

export default function TechRing({ items }) {
  const [narrow, setNarrow] = useState(
    () => window.matchMedia(NARROW).matches
  );

  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Every other one, so what is left is still spread across the whole list
  // rather than being the first half of it.
  const shown = useMemo(
    () => (narrow ? items.filter((_, i) => i % 2 === 0) : items),
    [narrow, items]
  );

  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const chipsRef = useRef([]);
  const placeRef = useRef(null);
  const motion = useRef({
    angle: 0,
    velocity: IDLE_SPEED,
    dragging: false,
    lastX: 0,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let radiusX = 0;
    let lastTint = "";

    // Keep the widest chip clear of the card's edges. Measured rather than
    // guessed at: the chips shrink with the viewport and the list they are
    // built from changes, so a hard-coded inset is wrong the moment either does.
    const measure = () => {
      const widest = chipsRef.current.reduce(
        (w, el) => Math.max(w, el?.offsetWidth ?? 0),
        0
      );
      radiusX = Math.max(viewport.clientWidth / 2 - widest / 2 - 8, 60);
    };

    const place = () => {
      const step = (Math.PI * 2) / shown.length;
      const spin = (motion.current.angle * Math.PI) / 180;

      // Brand hues of the front-facing chips, weighted by how square-on they
      // are, accumulated as the chips are positioned.
      let r = 0;
      let g = 0;
      let b = 0;
      let weight = 0;

      chipsRef.current.forEach((el, i) => {
        if (!el) return;

        const a = i * step + spin;
        const near = Math.cos(a); // 1 at the front, -1 at the back
        const depth = (near + 1) / 2; // 0..1
        const x = Math.sin(a) * radiusX;
        const y = near * LIFT;
        const scale = 0.72 + depth * 0.38;

        el.style.transform =
          `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)` +
          ` scale(${scale.toFixed(3)})`;
        el.style.opacity = (0.25 + depth * 0.75).toFixed(3);
        el.style.zIndex = String(Math.round(depth * 100));

        // Chips past the halfway point are behind the viewer and contribute
        // nothing, which is what stops the far side washing the hue back out.
        const tint = near > 0 && techTints[shown[i]];
        if (!tint) return;

        const w = near ** TINT_FOCUS;
        r += tint[0] * w;
        g += tint[1] * w;
        b += tint[2] * w;
        weight += w;
      });

      if (!weight) return;
      const snap = (v) => Math.round(v / weight / TINT_STEP) * TINT_STEP;
      const tint = `${snap(r)} ${snap(g)} ${snap(b)}`;
      if (tint === lastTint) return;
      lastTint = tint;
      stageRef.current?.style.setProperty("--ring-tint", tint);
    };
    placeRef.current = place;

    const loop = () => {
      const m = motion.current;
      if (!m.dragging) {
        // Ease whatever velocity the drag left behind back to the idle spin.
        m.velocity += (IDLE_SPEED - m.velocity) * 0.03;
        m.angle += m.velocity;
      }
      place();
      raf = requestAnimationFrame(loop);
    };

    // React only fills refs for what it rendered, so drop any left behind by a
    // longer list before anything measures or places them.
    chipsRef.current.length = shown.length;

    const start = () => {
      cancelAnimationFrame(raf);
      measure();
      if (reduce.matches) place();
      else raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      measure();
      place();
    };

    start();
    window.addEventListener("resize", onResize);
    reduce.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      reduce.removeEventListener("change", start);
    };
  }, [shown]);

  const onPointerDown = (e) => {
    const m = motion.current;
    m.dragging = true;
    m.lastX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    const m = motion.current;
    if (!m.dragging) return;

    const delta = (e.clientX - m.lastX) * DRAG_SCALE;
    m.lastX = e.clientX;
    m.angle += delta;
    m.velocity = delta;

    // Reduced motion parks the rAF loop, so repaint from here too.
    placeRef.current?.();
  };

  const endDrag = (e) => {
    const m = motion.current;
    if (!m.dragging) return;
    m.dragging = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  return (
    <div ref={stageRef} className="ring-stage">
      {/* Wash behind the chips, coloured by whichever logo is facing you.
          Outside .ring-mask so it can bleed up behind the heading — the card
          in <Skills /> is what clips it. */}
      <div className="ring-glow" aria-hidden="true" />

      <div className="ring-mask">
        <div
          ref={viewportRef}
          className="ring-viewport"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {shown.map((item, i) => (
            <span
              key={item}
              ref={(el) => {
                chipsRef.current[i] = el;
              }}
              className="ring-item"
            >
              <TechIcon name={item} />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
