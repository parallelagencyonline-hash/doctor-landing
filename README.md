# Dr. Juan Luis Lorenzana Rosete — Landing Page

Marketing landing page for **Dr. Juan Luis Lorenzana Rosete**, ginecólogo y
obstetra especialista en cirugía endoscópica (laparoscopia e histeroscopia) en
Star Médica Tlalnepantla, Estado de México.

Built with [Astro](https://astro.build) as a fully static site (zero
client-side framework JS; only the Mas Pacientes booking widget loads its own
embed script). The visual language is a 1:1 port of the **Mas Pacientes design
system** — deep navy ground, petrol-teal + cyan accents, editorial serif
(Newsreader) paired with a humanist grotesque (Hanken Grotesk).

## Getting started

```bash
npm install       # install dependencies
npm run dev       # local dev server at http://localhost:4321
npm run build     # production build → dist/
npm run preview   # serve the built site locally
```

Requires Node 18.20.8+ / 20.3+ / 22+.

## Project structure

```
├── astro.config.mjs
├── public/
│   └── assets/img/            # photography, logo, social-proof marks
├── src/
│   ├── layouts/Base.astro     # <head>, meta/OG tags, global CSS
│   ├── pages/index.astro      # page composition (all sections)
│   ├── styles/global.css      # design tokens + base + hover states
│   ├── lib/site.ts            # shared links (booking, maps, WhatsApp, contact)
│   └── components/
│       ├── Icon · Button · Stars · Tag · SectionLabel   # DS primitives
│       ├── CredentialItem · ServiceCard · ReviewCard    # DS content blocks
│       └── Header · Hero · Services · About · Approach   # page sections
│           · Testimonials · Locations · Booking · Footer
└── project/                   # original Claude Design handoff bundle
    ├── HANDOFF.md             # the "coding agents read this first" note
    ├── DoctorLanding.dc.html  # design prototype (source of truth)
    ├── App.jsx                # final iterated design
    └── chats/                 # design conversation transcripts
```

## Key integrations

- **Booking widget** — every "Agendar" CTA and the booking section iframe point
  to `https://api.maspacientes.io/widget/booking/p4e1wyraEMxG3OQ4Qc9S`; the
  section loads `form_embed.js` for auto-resize.
- **Google Maps** — "Ver en Maps" → `https://maps.app.goo.gl/3TvT9kwNq3Z6h1nw5`.
- **WhatsApp** — hero CTA → `https://wa.me/525528394494`.

## Design fidelity notes

- The Astro components are a faithful port of the final `project/App.jsx`
  (including the heavily-iterated hero spacing/banner). Interactive hover states
  that were inline JS handlers in the React prototype are reproduced with CSS in
  `global.css`; smooth in-page scrolling uses native CSS + `scroll-margin-top`.
- Lucide icons and the WhatsApp glyph are inlined as SVG in `Icon.astro` so the
  static build needs no icon CDN or client runtime.
- Fonts are the design system's flagged Google Fonts substitutions (Newsreader,
  Hanken Grotesk, IBM Plex Mono).
- The three photographs were recompressed for web delivery (~7 MB → ~325 KB
  total) without changing which images are shown.
