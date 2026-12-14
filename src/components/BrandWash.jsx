import { brands } from "../data/brands";

// Faint brand-coloured glow behind a card. Low opacity on purpose — enough to
// read as the company's colour, not so much that the card stops belonging to
// the page. Brightens a little when the card is hovered.
//
// Each layer answers to two groups: the unnamed one, for cards whose whole body
// is the hover target, and `group/card`, for cards that contain rows which are
// groups in their own right. An unnamed group-hover matches any ancestor group,
// so on those cards it would be the row firing the wash — and every other row's
// hover along with it.
export default function BrandWash({ brand }) {
  const c = brands[brand];

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span
        style={{ background: c[1] }}
        className="absolute -right-12 -top-16 h-48 w-48 rounded-full opacity-20 blur-3xl transition-opacity duration-700 group-hover:opacity-40 group-hover/card:opacity-40"
      />
      <span
        style={{ background: c[3] }}
        className="absolute -bottom-20 -left-12 h-44 w-44 rounded-full opacity-15 blur-3xl transition-opacity duration-700 group-hover:opacity-30 group-hover/card:opacity-30"
      />
      <span
        style={{ background: c[0] }}
        className="absolute -top-10 left-1/3 h-32 w-32 rounded-full opacity-10 blur-3xl transition-opacity duration-700 group-hover:opacity-25 group-hover/card:opacity-25"
      />
    </span>
  );
}

// The palette as dots, swelling one after another when the card is hovered.
export function Swatches({ brand, className = "" }) {
  return (
    <span className={`hidden gap-1.5 sm:flex ${className}`}>
      {brands[brand].map((hex, i) => (
        <span
          key={hex}
          style={{ background: hex, transitionDelay: `${i * 60}ms` }}
          className="h-2.5 w-2.5 rounded-full transition-transform duration-500 group-hover:scale-150 group-hover/card:scale-150"
        />
      ))}
    </span>
  );
}
