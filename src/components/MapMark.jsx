// Abstract street map in Google Maps' own colours: beige land, white roads with
// an amber arterial, blue water, green space and the red marker. Every colour
// is a --map-* token so the whole thing restyles between the light map and the
// dark one, the way Maps itself does.
export default function MapMark({ className = "" }) {
  return (
    <svg
      viewBox="0 0 200 130"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      {/* land */}
      <rect width="200" height="130" fill="var(--map-land)" />

      {/* water — a river across the top, drawn as a fat stroke */}
      <path
        d="M0 22 C38 36 58 8 98 24 S160 46 200 32"
        stroke="var(--map-water)"
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
      />

      {/* green space */}
      <g fill="var(--map-park)">
        <rect x="8" y="84" width="46" height="34" rx="5" />
        <rect x="150" y="52" width="44" height="26" rx="5" />
      </g>

      {/* blocks */}
      <g fill="var(--map-block)">
        <rect x="12" y="44" width="40" height="26" rx="2.5" />
        <rect x="72" y="40" width="38" height="30" rx="2.5" />
        <rect x="144" y="88" width="44" height="30" rx="2.5" />
        <rect x="72" y="92" width="40" height="26" rx="2.5" />
      </g>

      {/* street grid */}
      <g
        stroke="var(--map-road)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      >
        <path d="M0 76 H200" />
        <path d="M64 0 V130" />
        <path d="M138 0 V130" />
      </g>

      {/* arterial */}
      <path
        d="M-6 122 L62 70 L132 86 L206 30"
        stroke="var(--map-highway)"
        strokeWidth="5.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* marker */}
      <g transform="translate(100 40)">
        {/* The ping a map makes when it finds you — two rings a beat apart,
            centred on the marker's own shadow so they read as coming from the
            ground rather than from the pin head. Scaled rather than animating
            r, which is a CSS property on SVG geometry that not every engine
            animates; transform-box: fill-box puts the origin on each circle. */}
        <circle
          className="map-ping"
          cx="0"
          cy="44"
          r="9"
          fill="none"
          stroke="var(--map-pin)"
          strokeWidth="2"
        />
        <circle
          className="map-ping map-ping--late"
          cx="0"
          cy="44"
          r="9"
          fill="none"
          stroke="var(--map-pin)"
          strokeWidth="2"
        />
        <ellipse cx="0" cy="44" rx="7" ry="2.6" fill="rgb(0 0 0 / 0.18)" />
        <path
          d="M0 0c-7.7 0-14 6.3-14 14 0 10.5 14 29 14 29s14-18.5 14-29c0-7.7-6.3-14-14-14z"
          fill="var(--map-pin)"
        />
        <circle cx="0" cy="14" r="5" fill="var(--map-land)" />
      </g>
    </svg>
  );
}
