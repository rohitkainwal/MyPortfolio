import { useState } from "react";
import { ArrowDown, MapPin } from "lucide-react";
import MapMark from "./MapMark";
import Surface from "./Surface";
import Magnetic from "./Magnetic";
import useCountUp from "../hooks/useCountUp";
import useLocalTime from "../hooks/useLocalTime";
import { markIntroPlayed } from "../lib/session";
import { socials } from "../data/socials";
import { site, stats } from "../data/site";


export default function Hero() {
  const now = useLocalTime(site.timeZone);

  return (
    <section id="home" className="px-4 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Intro */}
          <Surface
            style={{ "--i": 0 }}
            className="card glass-editor rise flex min-w-0 flex-col justify-between gap-10 p-8 md:p-11 lg:col-span-7"
          >
            <div>
              <span className="chip intro-in" style={{ "--i": 0 }}>
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-current" />
                Available for work
              </span>

              {/* Reads straight into the headline below: "…a freelance /
                  UI/UX developer". The name is the one word in the line that
                  should land, so it takes --ink and the weight while the rest
                  sits back at --ink-3. */}
              {/* The intro, line by line: each line rises out of a mask (see
                  .intro-line in index.css). CSS rather than Motion so it
                  starts on the first frame instead of waiting for the
                  animation chunk, and so it still plays if script fails. */}
              <p className="intro-line mt-6 text-[13px] text-ink-3">
                {/* The flex row sits inside the masked span, not on it:
                    .intro-line > span sets display:block, and index.css is
                    unlayered, so it would win over Tailwind's flex. */}
                <span style={{ "--i": 1 }}>
                  <span className="flex flex-wrap items-center gap-x-1.5">
                    <span aria-hidden="true" className="wave">
                      👋
                    </span>
                    <span>Hi, I&apos;m</span>
                    <span className="font-semibold text-ink">{site.name}</span>
                    <span aria-hidden="true">—</span>
                    <span>a freelance</span>
                  </span>
                </span>
              </p>

              {/* The name rides in the heading as hidden text: it is the
                  phrase people search for, and it is on screen just above
                  in the greeting line. */}
              <h1 className="display-hero mt-3">
                <span className="sr-only">{site.name}, </span>
                <span className="intro-line">
                  <span style={{ "--i": 2 }}>UI/UX</span>
                </span>{" "}
                <span className="intro-line">
                  <span style={{ "--i": 3 }}>developer</span>
                </span>
              </h1>

              {/* No entrance of its own: this paragraph is the page's
                  largest text block, so the moment it first shows is the LCP
                  time. It arrives with its card. */}
              <p className="mt-6 max-w-md text-[13px] leading-relaxed text-ink-2">
                {site.intro}
              </p>
            </div>

            {/* The last thing in the intro, so its animationend is the one
                that marks the intro as played for this session. */}
            <div
              className="intro-in flex flex-wrap items-center gap-3"
              style={{ "--i": 5 }}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) markIntroPlayed();
              }}
            >
              <Magnetic>
                <a href="#contact" className="btn">
                  Book a call
                </a>
              </Magnetic>
              <Magnetic>
                <a href={site.resume} download className="btn btn-ghost">
                  Download CV
                </a>
              </Magnetic>
            </div>
          </Surface>

          {/* Side bento */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-5">
            <Surface
              tilt
              style={{ "--i": 1 }}
              className="card rise flex flex-col p-6"
            >
              <p className="text-[15px] font-semibold">{site.name}</p>
              <span className="chip mt-3 self-start">
                {site.shortRole}
              </span>

              {/* Where I'm based, and what time it is there. The clock is the
                  one thing on this card that a client actually needs: it says
                  whether I am awake when they are. */}
              <div className="relative my-5 flex-1 overflow-hidden rounded-2xl border border-line bg-card-2">
                <MapMark className="map-fade h-full min-h-24 w-full" />

                <span className="map-coords mono">{site.coords}</span>

                <div className="map-bar">
                  <p className="flex items-center gap-1.5">
                    <MapPin size={12} />
                    {site.location}
                  </p>
                  <p className="mono" title={`Local time in ${site.location}`}>
                    {now} {site.timeZoneLabel}
                  </p>
                </div>
              </div>

              <p className="text-[12px] text-ink-2">
                {site.years} years designing & building for the web.
              </p>
            </Surface>

            <Photo />

            <Surface
              tilt
              style={{ "--i": 3 }}
              className="card rise flex flex-col items-start justify-between gap-5 p-6 sm:col-span-2 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-4"
            >
              <p className="display text-base leading-tight">
                Let&apos;s build
                <br />
                something good.
              </p>
              <div className="flex flex-wrap gap-2">
                {socials.map((social) => {
                  const Icon = social.Icon;
                  return (
                    <Magnetic key={social.label} strength={0.4}>
                      <a
                        href={social.href}
                        target={
                          social.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        style={{ color: social.color }}
                        className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card transition-[scale,box-shadow] duration-300 hover:scale-105 hover:shadow-md"
                      >
                        <Icon size={17} />
                      </a>
                    </Magnetic>
                  );
                })}
              </div>
            </Surface>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
          {stats.map((stat, i) => (
            <Stat
              key={stat.label}
              stat={stat}
              tint={i + 1}
              order={4 + i}
            />
          ))}
        </div>

        <a
          href="#projects"
          className="mx-auto mt-10 flex w-fit items-center gap-2 text-[12px] text-ink-3 transition-colors hover:text-ink"
        >
          Scroll to see my work
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}

// `tint` picks one of the three .stat-card--N hues defined in index.css.
function Stat({ stat, tint, order }) {
  const { ref, display } = useCountUp(stat.value);

  return (
    <Surface
      tilt
      style={{ "--i": order }}
      className={`card stat-card stat-card--${tint} rise shine overflow-hidden p-4 sm:p-6`}
    >
      <p ref={ref} className="stat-value display text-xl tabular-nums sm:text-2xl">
        {display}
      </p>
      <p className="mono mt-2 text-[10px] leading-snug uppercase tracking-[0.06em] text-ink-3 sm:text-[11px]">
        {stat.label}
      </p>
    </Surface>
  );
}

// Photo is desaturated and faded into the card (see .photo-frame in index.css)
// so it blends with the layout. Falls back to initials if the file is missing.
function Photo() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <Surface
        style={{ "--i": 2 }}
        className="card rise grid min-h-52 place-items-center"
      >
        <span className="display text-2xl text-ink-3">
          {site.initials}
        </span>
      </Surface>
    );
  }

  return (
    <Surface
      tilt
      style={{ "--i": 2 }}
      className="card photo-frame rise aspect-square min-h-52 sm:aspect-auto"
    >
      <img
        src={site.photo}
        alt={site.name}
        onError={() => setFailed(true)}
        className="float-soft h-full w-full object-cover"
      />
      {/* Four corner marks, drawn in one element out of eight gradients. They
          widen on hover alongside the photo coming back to full colour. */}
      <span aria-hidden="true" className="photo-marks" />
    </Surface>
  );
}
