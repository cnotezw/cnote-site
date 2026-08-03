# CNote Solutions — website

Marketing site for CNote Solutions, built with **Astro + TypeScript**. This replaces the
original Claude design (`../cnote/index.html`), which used a non-editable runtime (`support.js`)
and isn't suited to ongoing development. The design tokens, copy and layout were ported over
faithfully.

## Commands

```bash
npm install      # once
npm run dev      # local dev server at http://localhost:4321
npm run build    # static build into dist/
npm run preview  # preview the built site
```

## How it's organized

```
public/assets/          logos + favicon (served at /assets/…)
src/
  styles/global.css     design tokens (accent #0080f8, ground #f3f2f2, ink #201e1d)
                        + utility classes: .btn .btn-primary .btn-ghost .tag .hr .nav .grayscale
  data/site.ts          ALL copy + lists (projects, services, steps, sectors, stack, team).
                        Edit content here — this is the old renderVals() from the design.
  layouts/Base.astro    <html>/<head>, meta tags, pulls in global.css
  components/            one .astro file per section
  pages/index.astro     composes the sections + <hr> dividers
```

### The pattern (all sections follow it)

- Layout/copy that repeats → a typed array in `src/data/site.ts`.
- A section → a `.astro` component that imports its data and `.map()`s over it
  (this is the replacement for the design's `<sc-for>` loops).
- Conditional variants (like the Hero A/B) → a `variant` prop and `{cond && (…)}`
  (the replacement for `<sc-if>`).
- Styling stays as inline `style="…"` for pixel fidelity with the original; shared
  bits (buttons, tags, rules, colors) come from `global.css`.

## Design rules (keep these — they're deliberate)

- Accent `#0080f8`; small accent text `#0053a8`. Ground `#f3f2f2`, ink `#201e1d`.
- **No rounded corners** (`--radius-md: 0`). Dividers are **2px**.
- Type is **Archivo** (weights 400 / 600 / 800), loaded in `global.css`.

## Status — full page ported ✅

- [x] Project scaffold, build + dev working
- [x] `global.css` tokens + utilities
- [x] `data/site.ts` — all content typed
- [x] Base layout, Nav, Hero (A + B), Work, Services
- [x] Process, CloseAttention band, Sectors, Stack, Team
- [x] Contact poster (full-bleed blue) + Footer

Every section from the original `../cnote/index.html` is now a component in `src/components/`
and composed in `src/pages/index.astro`. Build is clean; the page renders top to bottom.

## What's left (content, not code)

- [ ] Real team names / roles + portrait photos (`src/data/site.ts` + `public/assets/team/`)
- [ ] Real work screenshots (`public/assets/work/`) — swap the `.image-slot` divs for `<img>`
- [ ] A photo for the "Fewer clients, closer attention" band
- [ ] Confirm the tech-stack chips are accurate (`stack` in `src/data/site.ts`)
- [ ] Decide the Hero variant (`<Hero variant="A" />` in `index.astro`) and drop the unused one if you like
- [ ] Set the real domain in `astro.config.mjs` (`site`)

## Images

The original used a drag-and-drop `<image-slot>`. Here they're plain
`<div class="image-slot">` placeholders. As real photos arrive, drop them in
`public/assets/work/` and `public/assets/team/` and swap the placeholder for an
`<img>` (see the TODO comment in `components/Work.astro`).

## Deploy

Static output — push to GitHub and connect Vercel / Netlify / Cloudflare Pages (build
command `npm run build`, output dir `dist`). Set the real domain in `astro.config.mjs` (`site`).
A contact form later = an Astro server endpoint (needs an adapter) or a form service like Formspree.
