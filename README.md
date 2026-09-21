# Ajay Kumar — Portfolio

Personal portfolio site built with React 19, Vite 7 and Tailwind CSS v4.

## Features

- **Bento layout** — frosted glass cards on a soft neutral canvas.
- **Dark / light mode** — persisted to `localStorage` and applied before first
  paint, so there's no flash of the wrong theme.
- **Token-driven styling** — every colour resolves through CSS variables defined
  in `src/index.css`, so a theme change updates the whole page at once.
- **Scroll-aware navigation** — active-section highlighting via
  `IntersectionObserver` and a real read-progress bar.
- **Motion with restraint** — reveal-on-scroll and a tech marquee, both disabled
  under `prefers-reduced-motion`.
- **Accessible** — skip link, visible focus rings, labelled controls, ARIA-wired
  form errors and keyboard-operable menus.
- **Validated contact form** with toast feedback.

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # production build to dist/
npm run preview  # preview the production build
npm run lint     # eslint
```

## Editing content

Almost all copy and links live in two files — no component edits needed:

| File                   | Contains                                             |
| ---------------------- | ---------------------------------------------------- |
| `src/data/site.js`     | Name, roles, tagline, email, social links, skills, experience, stats |
| `src/data/Projects.js` | The project cards                                    |

Add a project by appending an object to the `projects` array. Leave `live` empty
and the live-demo button is simply not rendered.

## Configuration

| Item                  | How                                                                     |
| --------------------- | ----------------------------------------------------------------------- |
| Resume download       | Put your `resume.pdf` in `public/` (hero + navbar link to `/resume.pdf`) |
| Profile photo         | `public/profile.webp`, referenced by `site.photo`                        |
| Project screenshots   | `public/*.webp`, referenced by each project's `image`                    |
| Contact form delivery | Set `VITE_CONTACT_ENDPOINT` in a `.env` file at the project root          |
| Colours / theme       | `src/index.css` (`:root` for light, `[data-theme="dark"]` for dark)      |

Without `VITE_CONTACT_ENDPOINT` the contact form falls back to opening the
visitor's mail client, so it still works out of the box. Any service that
accepts a JSON `POST` of `{ name, email, message }` will do — Formspree,
Web3Forms, or your own API:

```bash
# .env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id
```

Only variables prefixed with `VITE_` are exposed to the browser bundle — never
put server-side secrets in one.

## Structure

```
src/
├─ components/     UI sections + Reveal / SectionHeading / Background helpers
├─ data/           site.js, Projects.js  ← edit these
├─ theme/          ThemeProvider + theme context
├─ index.css       design tokens, animations, base styles
└─ App.jsx
```
