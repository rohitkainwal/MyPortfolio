// Palettes for the cards that wear a company's own colours. Five steps each so
// the swatch rows all read the same length; the wash pulls three of them.
//
// Figma is the odd one out with five distinct hues because its mark genuinely
// is five colours. The rest are ramps of a single brand hue, which is what
// keeps a row of these cards from turning into a rainbow.
export const brands = {
  // The five colours of the Figma mark.
  figma: ["#F24E1E", "#A259FF", "#FF7262", "#1ABCFE", "#0ACF83"],

  // The five levels of the GitHub contribution graph.
  github: ["#9BE9A8", "#40C463", "#30A14E", "#216E39", "#0E4429"],

  // LinkedIn blue, light to dark, around its #0A66C2 primary.
  linkedin: ["#9BCAFA", "#70B5F9", "#378FE9", "#0A66C2", "#004182"],

  // Dribbble pink, light to dark, around its #EA4C89 primary.
  dribbble: ["#FBC7DB", "#F082AC", "#EA4C89", "#C32361", "#8E1C48"],

  // Sampled from NomadGo's own landing page: forest green headline, emerald
  // buttons, and the orange script accent.
  nomadgo: ["#0B5D3B", "#12A05C", "#4CC98A", "#F27127", "#F9A05C"],

  // Nature's Cart: the deep green of its header bars through to the lime in
  // the logo leaf and the pale mint its hero sits on.
  naturescart: ["#0E5B26", "#17792F", "#2E9E3F", "#7CBF3F", "#C9E3B4"],

  // WriteHub runs a dark UI with a switchable accent. Cyan is the one it ships
  // selected, and the rest are colours from its own theme picker.
  writehub: ["#1FC7DE", "#22D3EE", "#4F7DF3", "#7C3AED", "#E0338A"],
};
