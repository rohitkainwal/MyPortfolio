import { useEffect, useRef } from "react";
import afterLoad from "../lib/afterLoad";

// Ambient depth field: points scattered through a 3D box, perspective-projected
// onto a canvas. The field yaws and pitches towards the pointer and drifts as
// you scroll, which gives the flat bento layout something to sit in front of.
// Neutral only — it borrows --ink, so it follows the theme instead of adding
// colour the rest of the page doesn't use.

const COUNT = 88;
const FOCAL = 620;
const NEAR = 260;
const DEPTH = 1500;
const CENTRE_Z = NEAR + DEPTH / 2;
const LINK_DISTANCE = 116;
const LINK_DISTANCE_SQ = LINK_DISTANCE * LINK_DISTANCE;
const LINK_LEVELS = 8;

function readInk() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--ink")
    .trim()
    .replace("#", "");
  if (raw.length !== 6) return [13, 13, 15];
  return [0, 2, 4].map((i) => parseInt(raw.slice(i, i + 2), 16));
}

export default function Backdrop() {
  const canvasRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let ink = readInk();
    let raf = 0;
    let running = true;

    // Link index pairs, bucketed by opacity step; reused every frame.
    const links = Array.from({ length: LINK_LEVELS }, () => []);

    const target = { x: 0, y: 0 }; // pointer, -1..1
    const view = { x: 0, y: 0 }; // eased towards target
    let scrollShift = 0;

    const points = Array.from({ length: COUNT }, () => ({
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: Math.random(),
      speed: 0.00016 + Math.random() * 0.0004,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (e) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;

      // The CSS spotlight layer rides the same pointer read.
      rootRef.current?.style.setProperty("--px", `${e.clientX}px`);
      rootRef.current?.style.setProperty("--py", `${e.clientY}px`);
    };

    const onScroll = () => {
      scrollShift = -window.scrollY * 0.055;
    };

    // Project one point through the current yaw/pitch into screen space.
    const project = (p, spread, cx, cy, yaw, pitch) => {
      const X = p.x * spread;
      const Y = p.y * spread;
      const Z = NEAR + p.z * DEPTH;

      const dz = Z - CENTRE_Z;
      const x1 = X * Math.cos(yaw) + dz * Math.sin(yaw);
      const z1 = -X * Math.sin(yaw) + dz * Math.cos(yaw);

      const y1 = Y * Math.cos(pitch) - z1 * Math.sin(pitch);
      const z2 = Y * Math.sin(pitch) + z1 * Math.cos(pitch) + CENTRE_Z;

      const scale = FOCAL / Math.max(z2, 1);
      return {
        sx: cx + x1 * scale,
        sy: cy + (y1 + scrollShift) * scale,
        scale,
        depth: (z2 - NEAR) / DEPTH, // 0 near, 1 far
      };
    };

    const draw = () => {
      const cx = width / 2;
      const cy = height / 2;
      const spread = Math.max(width, height) * 0.85;

      view.x += (target.x - view.x) * 0.045;
      view.y += (target.y - view.y) * 0.045;

      const yaw = view.x * 0.2;
      const pitch = view.y * 0.15;

      ctx.clearRect(0, 0, width, height);

      const screen = [];
      for (const p of points) {
        if (!reduce.matches) {
          p.z -= p.speed;
          if (p.z < 0) p.z += 1;
        }
        screen.push(project(p, spread, cx, cy, yaw, pitch));
      }

      // Links first, so the dots sit on top of them. Each link's opacity is
      // rounded to one of LINK_LEVELS steps and every link at a step goes into
      // one path, so a frame is a handful of stroke() calls rather than one per
      // link. The steps are under 0.02 apart, which the eye can't separate on
      // lines this faint, and on a slow phone it is the difference between a
      // frame that fits and one that stalls the page.
      ctx.lineWidth = 1;
      for (const level of links) level.length = 0;
      for (let i = 0; i < screen.length; i++) {
        for (let j = i + 1; j < screen.length; j++) {
          const dx = screen[i].sx - screen[j].sx;
          const dy = screen[i].sy - screen[j].sy;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK_DISTANCE_SQ) continue;

          const near = 1 - (screen[i].depth + screen[j].depth) / 2;
          const strength = (1 - Math.sqrt(d2) / LINK_DISTANCE) * near;
          const level = Math.min(
            LINK_LEVELS - 1,
            Math.floor(strength * LINK_LEVELS)
          );
          if (level >= 0) links[level].push(i, j);
        }
      }
      links.forEach((pairs, level) => {
        if (!pairs.length) return;
        const alpha = ((level + 0.5) / LINK_LEVELS) * 0.14;
        ctx.strokeStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${alpha})`;
        ctx.beginPath();
        for (let k = 0; k < pairs.length; k += 2) {
          const a = screen[pairs[k]];
          const b = screen[pairs[k + 1]];
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
        }
        ctx.stroke();
      });

      for (const s of screen) {
        const r = Math.max(s.scale * 1.5, 0.4);
        const alpha = (1 - s.depth) * 0.42 + 0.05;
        ctx.fillStyle = `rgba(${ink[0]},${ink[1]},${ink[2]},${alpha})`;
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      draw();
      if (running) raf = requestAnimationFrame(loop);
    };

    // Follow the theme toggle so the field never fights the palette.
    const themeWatcher = new MutationObserver(() => {
      ink = readInk();
      if (reduce.matches) draw();
    });
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Nothing to animate while the tab is hidden.
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduce.matches) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        running = false;
        draw(); // one static frame
      } else {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    onScroll();
    // Nothing is drawn until the page has loaded. A single frame of this
    // field (every pair of points tested for a link) costs hundreds of
    // milliseconds on a slow phone, which is not worth spending ahead of the
    // first paint on a background.
    let disposed = false;
    afterLoad().then(() => {
      if (!disposed) start();
    });

    const onResize = () => {
      resize();
      if (!running) draw();
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    reduce.addEventListener("change", start);

    return () => {
      running = false;
      disposed = true;
      cancelAnimationFrame(raf);
      themeWatcher.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      reduce.removeEventListener("change", start);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
    >
      <div className="ambient-wash absolute inset-0" />
      <div className="backdrop-grid absolute inset-0 opacity-70" />
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="spotlight absolute inset-0" />
      <div className="grain absolute inset-0" />
    </div>
  );
}
