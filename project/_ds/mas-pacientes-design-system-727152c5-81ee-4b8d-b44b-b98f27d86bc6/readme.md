# Mas Pacientes — Design System

A brand & UI system for **Mas Pacientes** (maspacientes.io / .mx), a Mexican
digital agency + platform that helps doctors and surgeons attract more patients:
they build premium medical websites, run ad campaigns, automate review collection,
and provide an online scheduling widget (`api.maspacientes.io`).

This system captures the visual language Mas Pacientes uses to build those
high-end doctor sites. It is modelled on their flagship build, the urology site
for **Dr. Carlos Campos** — an editorial, trust-first, bilingual-feeling (Spanish,
México) medical brand: deep navy ground, petrol-teal + cyan accents drawn from
the urology mark, cool clinical photography, and calm, plain-language copy.

> **Note on scope.** The agency's own corporate logo was not provided, so the
> *example client* mark (Dr. Carlos Campos urology logo) is used in specimen
> cards and the UI kit to demonstrate the system in context. Swap in the real
> Mas Pacientes assets when available — see CAVEATS.

## Sources

- **Primary reference:** https://www.drcarloscamposurologia.com/ (flagship build)
- **Company:** https://maspacientes.io/ · https://maspacientes.mx · @maspacientes.io
- **Scheduling platform:** `api.maspacientes.io` (booking widget embedded on client sites)
- Brand imagery pulled from the client's Cloudinary CDN (`res.cloudinary.com/dsy3gkmmc`)
  and saved to `assets/img/`.

No codebase or Figma file was provided; foundations are derived from the live
flagship site + the logo mark.

---

## CONTENT FUNDAMENTALS

**Language:** Spanish (México). Warm, professional, never clinical-cold.

**Voice / point of view:** Speaks in the **first person as the doctor** ("Soy el
Dr…", "Mi compromiso es simple") and addresses the patient with the informal
**"tú"** ("entiendas tu cuerpo", "Agenda tu consulta", "Conóceme"). The result is
intimate and reassuring — a person, not an institution.

**Tone:** Ethical, calm, plain-spoken, anti-hype. The core promise is
*understanding before intervention* ("Un urólogo que explica antes de operar",
"Primero entender. Después, si es necesario, intervenir."). Reassurance over fear.

**Casing:** Sentence case for headlines and body. **UPPERCASE + wide tracking**
reserved for short eyebrows / category tags ("SERVICIOS", "LÁSER HOLMIUM",
"30 MIN", "01 / 02"). Headlines often end with a period — declarative, settled
("Reserva en minutos.", "Tres principios. Una sola medicina.").

**Sentence shape:** Short. Often a bold claim + a calm qualifier. Numbers are
concrete and earned ("Consultas de 30 minutos", "+425 reseñas", "5.0 promedio",
"Respuesta en < 5 min"). Credentials are stated precisely ("Céd. Prof. 11975939").

**Emoji:** None. The brand never uses emoji. Trust is carried by typography,
verified-review badges (Google, Doctoralia), and institutional logos.

**Sample copy:**
- Hero: *"Urólogo especialista en CDMX — Enfoque ético y cercano…"*
- Eyebrow: *"Urología · Oncología · Andrología"*
- CTA: *"Agenda tu consulta"* / *"Conóceme"* / *"Agendar aquí"*
- Reassurance: *"El acompañamiento no termina al salir del consultorio."*

---

## VISUAL FOUNDATIONS

**Color.** Deep navy is the ground (`--navy-800 #1B263B`, the site theme-color;
`--navy-900 #0D1B2A` for footers/overlays). The accent is a **petrol teal**
(`--teal-700 #15606E`) sampled from the urology "C" mark, with a **bright cyan**
(`--cyan-400 #5FB7CE`, the kidney highlight) for glows and on-dark emphasis.
Neutrals are **cool greys** (`--slate-*`) on a warm-cool off-white page
(`--paper #F7F8F7`) with a tinted section band (`--mist #EDF1F3`). Semantics:
calm green for availability, WhatsApp green for contact, gold for review stars.
Dark navy sections alternate with light sections to pace the page.

**Type.** Editorial-medical pairing (see SUBSTITUTION note): a refined serif
(**Newsreader**) for the largest human statements and pull-quotes — set at a
negative tracking, weight 400 — against a humanist grotesque (**Hanken Grotesk**)
for UI, headings and body. Mono (**IBM Plex Mono**) for data: cédula numbers,
"01 / 09", durations. Body runs at 16px / line-height 1.6 for calm reading.

**Spacing & layout.** 4px base grid; generous, breathing section padding
(`--section-pad-y`, clamps to ~8rem). Centered max-width container (1200px) with
fluid gutters. Two-column splits (text + portrait) are the workhorse layout.
Content measures are constrained (~46–56ch) so paragraphs never sprawl.

**Backgrounds.** Mostly solid (paper / mist / navy) — *not* gradient-heavy.
The one decorative flourish is a soft **radial cyan glow** behind the navy hero.
Photography is used full-bleed inside rounded media frames, never as page-wide
hero washes. No textures, no patterns.

**Imagery.** Cool, bright, clean, professional. Real portraits and clinical
settings (glass hospital towers, consultorios). Slightly desaturated, true-to-life
white-coat / navy-scrubs palette — never warm-filtered or moody. Photos sit in
`--radius-lg`/`--radius-xl` frames with soft shadows; on media, an ink scrim
(`--scrim-ink`) carries small uppercase labels.

**Corner radii.** Soft and generous: cards `--radius-lg (24px)`, media
`--radius-xl (32px)`, inputs `--radius-sm/md`, **buttons are fully pill-shaped**
(`--radius-pill`). Nothing is sharp-cornered.

**Cards.** White surface, 1px hairline border (`--border-card`, ~7% ink), soft
low-spread shadow (`--shadow-sm`). On hover they **lift 4px** and deepen to
`--shadow-md` with a faint teal border tint. No colored left-border accents.

**Shadows.** Cool-tinted (ink-based rgba), soft, low-spread — `xs → lg`. Used
sparingly for elevation and on the floating proof / booking cards.

**Borders.** Thin hairlines (1px). On light: ~10–16% ink. On navy:
`--border-on-dark` (~14% white). Credential items use a 2px teal/cyan left rule.

**Motion.** Calm and short. `--ease-out` (cubic-bezier .22,1,.36,1), durations
140–420ms. Fades and gentle translateY lifts — **no bounce, no spin, no infinite
loops**. Hover = lift + color shift; nothing flashy.

**Hover / press states.** Buttons: primary darkens (`--accent-hover`) and lifts
1px; secondary borders darken to navy; ghost gets a faint ink tint. Cards lift.
Links shift to teal and gain an underline (3px offset). Press is implied by the
quick transition rather than an explicit shrink.

**Transparency & blur.** The sticky header is frosted glass
(`backdrop-filter: var(--blur-glass)`, ~82% paper). On-dark surfaces use low-alpha
white fills (`rgba(255,255,255,0.04)`). Otherwise surfaces are opaque.

**Focus.** Visible 2px teal outline + a cyan glow ring (`--shadow-glow`) on inputs.

---

## ICONOGRAPHY

The flagship site is **icon-light** — it leans on typographic category *tags*
("Oncología", "Láser Holmium", "30 min") rather than a dense icon set, plus
**brand logos as social proof** (Google, Facebook, Doctoralia — saved white-on-
transparent in `assets/img/`) and **institutional shields** (Universidad
Panamericana, INPer). Review stars are the one recurring iconographic glyph
(gold, `Stars` component).

For functional UI icons (phone, map-pin, calendar, check, play, bell) the system
standardizes on **Lucide** (1.75 stroke, rounded) — loaded from CDN in the UI kit.
*Substitution flag:* no icon set was found in a codebase, so Lucide is chosen as
the closest match to the clean, thin, rounded medical-UI style; swap if the brand
adopts a specific set. The **WhatsApp** brand glyph (not in Lucide) is included as
a single inline path in `ui_kits/medical-website/kit-lib.jsx`.

No emoji. No decorative/unicode glyphs as icons. Never hand-draw illustrations —
use real photography or the Lucide set.

**Assets in `assets/img/`:** `logo-drcarlos.png` (example client mark),
`hero-doctor.jpg`, `dr-vertical.jpg`, `consultorio*.jpg` (clinical photography),
`testimonial-1/2.jpg`, social proof logos, university shields.

---

## INDEX / MANIFEST

**Root**
- `styles.css` — single entry point (imports only). Consumers link this.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `effects.css`,
  `fonts.css` (Google Fonts), `base.css` (element defaults + `.mp-display`,
  `.mp-eyebrow` helpers).
- `assets/img/` — logos, photography, social-proof + institutional marks.
- `readme.md` (this file) · `SKILL.md` (Agent Skill wrapper).

**Components** (`window.MasPacientesDesignSystem_727152.*`)
- `components/core/` — **Button**, **Tag**, **SectionLabel**, **Stars**, **Input**
- `components/content/` — **ServiceCard**, **StatBlock**, **ReviewCard**, **CredentialItem**

**Foundations** (`foundations/*.html`) — specimen cards for the Design System tab:
colors (navy / teal / cyan / neutrals / semantic), type (display / headings / body /
labels / scale), spacing / radii / shadow, brand (logo / imagery).

**UI kit** (`ui_kits/medical-website/`) — full interactive recreation of a
Mas Pacientes doctor landing page: `Header`, `Hero`, `Services`, `About`,
`Approach`, `Testimonials`, `Locations`, `Booking` (live calendar + slot picker),
`Footer`, composed in `index.html`.

---

## CAVEATS

- **Fonts are substitutions** (Newsreader / Hanken Grotesk / IBM Plex Mono via
  Google Fonts). The flagship site's exact webfonts weren't provided. Share them
  to swap `tokens/fonts.css` + the family tokens.
- **Logo is the example client mark**, not the Mas Pacientes corporate logo (not
  provided). Replace `assets/img/logo-drcarlos.png` and `foundations/brand-logo.html`.
- **Accent palette inferred** from the logo + site theme-color; confirm exact hex.
- **Icons = Lucide** (substitution). Confirm or replace with the brand's set.
