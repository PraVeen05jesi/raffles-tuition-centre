# DESIGN.md — Raffles Tuition Centre

A design specification for the Raffles Tuition Centre marketing site, written to be read by a
coding agent as much as by a person. Every value here was measured from the approved static
build (direction A, *The Prospectus*, in the centre's own colours). Nothing in this file is a
taste preference invented on the way; where the static build leaves something open, the open item is
called out where it occurs, and again with the other placeholders in section 10.

**This file is the source of truth.** If a screenshot, a memory of the design, or a generic
pattern disagrees with this file, this file wins. If this file is silent, ask; do not fill the
gap with a default.

---

## 1. What this site is

A one-page site for Raffles Tuition Centre, a Tamil tuition centre at 7 Hindoo Road, Singapore.
It teaches Primary and Secondary Tamil against the MOE syllabus and the Cambridge curriculum,
in classes of five, ten lessons to a course, on Saturdays.

**Who reads it.** A parent in Singapore, on a phone, deciding whether to send a child for Tamil
tuition. They are comparing two or three centres. They want four things fast: what level is
covered, what it costs, when it runs, and whether the teaching is serious. They are not reading
for pleasure and they will not scroll twice.

**The one idea the design is built on: the prospectus.** The page is a printed school
prospectus, set as a document rather than as a landing page. That means: a serif for every
heading and every quoted voice, one violet field for the opening spread, one yellow band for the
numbers that decide things, hairline rules instead of cards, numbered items instead of icons
where a list is a list, and a wide margin of white around everything. The page earns trust by
looking like it was set by someone with a printer, not assembled by a template.

**What it is not.** Not a startup landing page, not a dashboard, not a card grid, not a dark
theme. Every decorative instinct that belongs to those is listed in section 12 and forbidden.

---

## 2. Colour

All values are the centre's own, sampled from their stylesheet and their logo. Only the two
logo colours (pink, teal) are not CSS variables on their site; they are the colours of the
logo file itself.

### 2.1 Tokens

```css
:root {
  /* ground */
  --paper:  #FFFFFF;   /* page ground */
  --field:  #F7F7FF;   /* pale lavender: testimonial band, pay-plan stop block, day-bar lunch */
  --dark:   #1B1B25;   /* the footer, and nothing else */
  --grain:  url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); /* static paper grain, alpha only, opacity .04 on hero field */

  /* ink */
  --ink:    #1F242E;   /* all headings and body text on light */
  --on-dark:#D2D3D5;   /* body text on --dark */
  --body:   rgba(31,36,46,.72);  /* running copy */
  --muted:  rgba(31,36,46,.66);  /* labels, eyebrows, secondary lines */

  /* brand */
  --accent:      #525FE1;  /* violet: the hero field, links, accents, first rules */
  --accent-deep: #3A48D4;  /* violet hover, defined by the centre, currently unused */
  --yellow: #FEC923;  /* the facts band ground, one CTA hover, the pay-plan button */
  --pink:   #E51E69;  /* logo colour: marks, the pay-plan stop rule, one SVG check */
  --teal:   #2CBBC6;  /* logo colour: footer labels, one day-bar block, two SVG leaves */
  --coral:  #F1503C;  /* the centre's link2. Defined, deliberately unused. See 2.2 */

  /* lines */
  --rule:       rgba(31,36,46,.14);  /* every hairline on light */
  --rule-warm:  rgba(31,36,46,.22);  /* dividers inside the yellow band */
  --rule-dark:  rgba(255,255,255,.14); /* the footer legal rule */
  --on-violet:  rgba(255,255,255,.95); /* copy on the violet field */
}
```

### 2.2 Where each colour is used, and where it is forbidden

| Colour | Used for | Forbidden |
| --- | --- | --- |
| `--paper` #FFFFFF | page ground, the enquiry button on violet, the header ground (at 94%) | never as a card fill on `--field` (the two grounds are only 1.07:1 apart and the card disappears) |
| `--field` #F7F7FF | the whole testimonial section, the pay-plan stop block, the lunch block in the day bar, the principle-mark plate (at 7% violet instead) | never behind body text at `--muted`; never as a section ground more than once per page |
| `--dark` #1B1B25 | the footer, full bleed, and nothing else | never a section above the footer, never a card, never a heading colour on light (1.10:1 on ink) |
| `--ink` #1F242E | headings, body, prices, form-free text | never on `--dark`; never on `--accent` |
| `--accent` #525FE1 | the hero copy field, section eyebrows, list counters, first rules of every list, links, the pay-plan paid month, the primary day-bar block | never as a large text field other than the hero; never as a gradient; never on `--yellow` as text (3.33:1) |
| `--yellow` #FEC923 | the facts band ground, the pay-plan submit button, the day-bar practice block, the yellow mark inside the principle SVGs, the hero CTA hover | **never as text on white or on `--field`** (1.54:1 / 1.45:1); never as a border on white; never a second full band on the page |
| `--pink` #E51E69 | the pay-plan stop rule (3px), one SVG check, two SVG leaves | never body text; never a heading; on white only at 24px and above (4.45:1, just under the 4.5 threshold for small text); on `--field` not at all as text (4.17:1) |
| `--teal` #2CBBC6 | footer eyebrow and address labels, the secondary day-bar block, two SVG leaves, one SVG stem | never text on white (2.33:1) or on `--field` (2.18:1); only ever a shape on light, or a label on `--dark` (7.34:1) |
| `--coral` #F1503C | nothing at present | not text on white (3.53:1); not a fill. It exists in the token set because the centre's stylesheet defines it; leave it unused rather than finding a job for it |

### 2.3 Measured contrast ratios

Computed from the hex values above (WCAG 2.1 relative luminance). The left column is the pair as
it appears in the design. Anything at or above 4.5:1 passes AA for normal text; 3:1 is the floor
for large text (24px, or 18.66px bold) and for UI borders.

| Pair | Ratio | Verdict |
| --- | --- | --- |
| `--ink` on `--paper` | 15.55:1 | body and headings, passes AAA |
| `--ink` on `--field` | 14.59:1 | passes AAA |
| `--ink` on `--yellow` | 10.07:1 | the facts band, passes AAA |
| `--body` (ink at .72) on `--paper` | 6.20:1 | passes AA |
| `--body` on `--field` | 6.00:1 | passes AA |
| `--muted` (ink at .66) on `--paper` | 5.11:1 | passes AA at label sizes |
| `--muted` on `--field` | 4.94:1 | passes AA |
| fact label (ink at .74) on `--yellow` | 5.27:1 | passes AA |
| white on `--accent` | 5.14:1 | hero headline, standfirst, buttons |
| `--on-violet` (white at .95) on `--accent` | 4.81:1 | hero lede, passes AA |
| `--accent` on `--paper` | 5.14:1 | eyebrows, links |
| `--accent` on `--field` | 4.83:1 | passes AA |
| `--on-dark` #D2D3D5 on `--dark` | 11.40:1 | footer body |
| `--teal` on `--dark` | 7.34:1 | footer labels |
| `#A5A6AA` form label on `--dark` | 7.02:1 | passes AA |
| `#96999F` legal on `--dark` | 5.98:1 | passes AA |
| white on input ground `#24242F` | 15.35:1 | passes |
| `--ink` on `--teal` | 6.69:1 | the secondary day-bar block |
| `--ink` on `#C9CBDD` | 9.68:1 | the lunch key square |
| **fails, and is fixed here:** white at .82 on `--accent` | 4.02:1 | the static build sets the paid month's label at 82% white. Below 4.5. **Set it to `rgba(255,255,255,.92)` → 4.62:1.** |
| **fails, and stays forbidden:** `--yellow` on white | 1.54:1 | never text |
| **fails, and stays forbidden:** `--teal` on white | 2.33:1 | never text |
| **fails, and stays forbidden:** `--pink` on white at small sizes | 4.45:1 | 24px and above only |
| **fails, and stays forbidden:** `--accent` on `--yellow` | 3.33:1 | never violet text on the yellow band |

### 2.4 The rules this palette lives by

1. **No yellow text on white, ever.** Yellow is a ground and a fill. The only yellow text in the
   whole design is the italic `em` inside the hero H1, which sits on violet, and the yellow
   underline on the hero's secondary link, which is a border, not text.
2. **No white text on the light end of the centre's own hero gradient.** Their site runs
   `#925DF6 → #CD89F8`; white on `#CD89F8` is about 2.4:1. The hero here is therefore flat
   `--accent`, never the gradient.
3. **No small pink text on pale.** Pink is a shape colour: a 3px rule, a check mark, two leaves.
4. **One colour per band.** A section is white, or `--field`, or `--yellow`, or `--dark`. Never
   two grounds inside one band, never a gradient anywhere.
5. **Rules are the only decoration.** No shadows on cards (there are no cards), no borders
   thicker than 1px except the 3px pink inset on the pay-plan stop and the 2–2.8px strokes
   inside the SVG marks.

---

## 3. Typography

Two families, both variable, both self-hosted as woff2, both with `font-display: swap`.

| Role | Family | File |
| --- | --- | --- |
| Every heading, every number that carries weight, every quoted voice, the italic accents | **Fraunces** | variable, weight axis 100–900, roman **and** italic. Only weight 400 is used, roman and italic |
| Everything else: body, labels, buttons, navigation, form fields, table cells | **Inter** | variable, weight axis 100–900. Only 400, 500 and 600 are used |

Fallbacks, in order: Fraunces → `Georgia, "Times New Roman", serif`; Inter →
`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Never substitute a different
display serif: Fraunces' high-contrast, slightly wonky forms are half the prospectus character.

Body baseline: `Inter 400`, **17px / 1.65**, `--ink`, with
`-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility`.

### 3.1 The scale

Measured at four viewport widths. `clamp()` values are the real CSS; the numbers are what they
resolve to.

| Element | Family / weight | Size at 1440 | at 1024 | at 768 | at 390 | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1 (hero) | Fraunces 400 | 73.4px | 52.2px | 46px | 39.8px | 0.97 | −0.025em |
| H2 (section) | Fraunces 400 | 48px | 34.8px | 32px | 32px | 1.06 | −0.02em |
| H2 (footer) | Fraunces 400 | 46px | 34.8px | 30px | 30px | 1.08 | −0.02em |
| Standfirst | Fraunces 400 italic | 22px | 22px | 22px | 22px | 1.65 | 0 |
| Mission line (Approach) | Fraunces 400 italic | 19px | 19px | 19px | 19px | 1.5 | 0 |
| Fact value | Fraunces 400 | 38px | 27.1px | 30px | 30px | 1 | −0.02em |
| Course title | Fraunces 400 | 30px | 30px | 30px | 30px | 1.12 | −0.015em |
| Course price | Fraunces 400 | 34px | 34px | 34px | 34px | 1.2 | −0.02em |
| Principle title | Fraunces 400 | 21px | 21px | 21px | 21px | 1.25 | −0.01em |
| Quote | Fraunces 400 | 21px | 21px | 21px | 19px | 1.48 | −0.01em |
| Timetable time | Fraunces 400 | 19px | 19px | 17px | 17px | 1.4 | 0.01em |
| Footer phone link | Fraunces 400 | 30px | 24.6px | 22px | 22px | 1.3 | 0 |
| Lede / running copy | Inter 400 | 17.5px | 17.5px | 16.5px | 16.5px | 1.65 | 0 |
| Body, course copy | Inter 400 | 17px | 17px | 17px | 17px | 1.65 | 0 |
| Principle body | Inter 400 | 15.5px | 15.5px | 15.5px | 15.5px | 1.6 | 0 |
| Module list item | Inter 400 | 15.5px | 15.5px | 15.5px | 15.5px | 1.5 | 0 |
| Fee term | Inter 400 | 16px | 16px | 16px | 16px | 1.55 | 0 |
| Address block | Inter 400 | 16px | 16px | 16px | 16px | 1.8 | 0 |
| Course spec row | Inter 400 | 14px | 14px | 14px | 14px | 1.45 | 0 |
| Phone pill (header) | Inter 500 | 13.5px | 13.5px | — | — | 1 | 0 |
| Nav link | Inter 500 | 12.5px | 12.5px | — | — | 1 | 0.1em |
| Button / CTA label | Inter 600 | 13px | 13px | 13px | 13px | 1 | 0.08em |
| Course link | Inter 600 | 12.5px | 12.5px | 12.5px | 12.5px | 1 | 0.1em |
| Fact label | Inter 500 | 12px | 12px | 10.5px | 10.5px | 1.4 | 0.12em |
| Timetable note | Inter 600 | 11.5px | 11.5px | 10px | 10px | 1.3 | 0.12em |
| Quote attribution | Inter 600 | 11.5px | 11.5px | 11.5px | 11.5px | 1.4 | 0.13em |
| Course spec label | Inter 500 | 11.5px | 11.5px | 11.5px | 11.5px | 1.4 | 0.04em |
| Teacher role | Inter 600 | 11px | 11px | 11px | 11px | 1.4 | 0.14em |
| Eyebrow | Inter 600 | 11px | 11px | 11px | 11px | 1.4 | 0.18em |
| Footer address label | Inter 600 | 11px | 11px | 11px | 11px | 1.4 | 0.16em |
| Form label | Inter 600 | 10.5px | 10.5px | 10.5px | 10.5px | 1.3 | 0.15em |
| Legal line | Inter 400 | 12px | 12px | 12px | 12px | 1.5 | 0 |
| Day-bar block time | Inter 500 | 11px | 11px | — (hidden) | — (hidden) | 1 | 0.09em |
| Day-bar block name | Inter 600 | 11.5px | 11.5px | — (hidden) | — (hidden) | 1 | 0.12em |

The `clamp()` expressions, verbatim:

```css
h1            { font-size: clamp(46px, 5.1vw, 76px); line-height: .97; letter-spacing: -.025em }
@media (max-width:820px){
  h1          { font-size: clamp(36px, 10.2vw, 46px) }
}
h2            { font-size: clamp(32px, 3.4vw, 48px); line-height: 1.06; letter-spacing: -.02em }
.fact b       { font-size: clamp(25px, 2.65vw, 38px); line-height: 1; letter-spacing: -.02em }
@media (max-width:820px){ .fact b { font-size: 30px } }
.close h2     { font-size: clamp(30px, 3.4vw, 46px); line-height: 1.08; letter-spacing: -.02em }
.close a.big  { font-size: clamp(22px, 2.4vw, 30px) }
```

### 3.2 Where the italic accent goes

Fraunces italic is a deliberate, sparing mark. It appears in exactly five places:

1. **Inside the H1, on the words "Tamil tuition" only**, and in `--yellow`. This is the one
   coloured word on the page. The rest of the H1 is roman white.
2. **The standfirst** under the H1 ("From Struggles to Success, One Lesson at a Time"), roman
   size 22px, white.
3. **The mission sentence** in the Approach section head, 19px, `--ink`, set off from the
   paragraph above it.
4. **The lunch break row** in the timetable, where the words are muted because nothing happens.
5. Nowhere else. Never italicise a quote (the quotes are roman Fraunces), never italicise a
   heading, never italicise a label.

### 3.3 Case rules

- **Sentence case** for H1, H2, H3, body, quotes, form labels' text content, addresses.
- **UPPERCASE, tracked** for: eyebrows (0.18em), nav links (0.1em), buttons and CTA labels
  (0.08em), fact labels (0.12em), timetable notes (0.12em), quote attributions (0.13em),
  course spec labels (0.04em), teacher roles (0.14em), footer address labels (0.16em), form
  labels (0.15em), day-bar block names (0.12em). These are set in the CSS with
  `text-transform: uppercase` and real tracking; they are never typed in capitals in the
  markup, so the underlying text stays readable to a screen reader and to search.
- **Tabular figures** for the timetable times (`font-variant-numeric: tabular-nums`) so the
  colons line up down the column.
- Prices keep their dollar sign and no space: `$200`, `$300`. The struck original price is
  `<s>$300</s>` at 17px `--muted`.
- No all-caps headings. No title-case headings. "Fee & Termination Policy" is the one heading
  with a title-case ampersand construction; keep it exactly as written.

### 3.4 Two values the static file inherits rather than sets

Set these explicitly in the React build; they are oversights in the static CSS, not choices:

- `.standfirst` has no `line-height`, so it inherits 1.65 at 22px and reads loose. **Set 1.35.**
- `.lede` and `.sec__head p` inherit 1.65 from body, which is correct for body copy at 17px but
  loose for the 17.5px hero lede. **Keep 1.65 in both** — measured as intended — but set it
  explicitly so a future change to body does not move them.

---

## 4. Spacing and layout

### 4.1 The container

```css
.wrap { max-width: 1280px; margin: 0 auto; padding: 0 48px }
@media (max-width:820px){ .wrap { padding: 0 22px } }
```

At 1440 the content column is **1184px** wide. At 1024 it is 928px. At 768 it is 724px. At 390
it is 346px. Nothing on the page is wider than the container except three full-bleed things:
the violet hero copy field, the yellow facts band, and the dark footer.

### 4.2 The column grid

There is no 12-column grid, and adding one is a mistake: the page is built from asymmetric
two-column splits with a fixed 64px gutter, and equal splits for lists. The splits, in order of
appearance:

| Region | Columns | Gap |
| --- | --- | --- |
| Hero | `1.02fr .98fr` (copy / photograph) | 0 |
| Facts band | `repeat(4, 1fr)` | 0, dividers instead |
| Every section head | `.9fr 1.4fr` (heading / explanation) | 64px |
| Approach | `1fr 1fr` (two principles across) | 0 64px |
| Principle item | `92px 1fr` (mark / text) | 0 24px |
| Course | `.85fr 1.15fr` (left stack / body) | 64px |
| Timetable row | `190px 1fr auto` (time / class / note) | 24px |
| Teachers | `repeat(5, 1fr)` | 24px |
| Testimonials | `1fr 1fr` | 0 64px |
| Fee terms | `1fr 1fr` | 0 64px |
| Fee term | `40px 1fr` (number / text) | 12px |
| Footer | `1.2fr 1fr` (enquiry / address) | 64px |
| Footer form | `1fr 1fr`, max 540px | 16px |

### 4.3 Vertical rhythm

```css
.sec          { padding: 96px 0; border-bottom: 1px solid var(--rule) }
@media (max-width:820px){ .sec { padding: 60px 0 } }
.sec__head    { margin-bottom: 56px }   /* 40px at <=1000 */
.hero         { min-height: 660px }
.hero__copy   { padding: 88px 60px 84px 48px }   /* 44px 48px 48px at <=1000; 44px 22px 48px at <=820 */
.top__in      { height: 92px }   /* 66px at <=820 */
.close        { padding: 88px 0 40px }   /* 60px 0 32px at <=820 */
.legal        { margin-top: 70px; padding-top: 24px }   /* 44px at <=820 */
```

The rhythm is: 96px of white above and below every section, one hairline between sections, and
56px between a section's heading block and its content. The hero and the facts band are the only
bands that ignore the 96px rule — the hero is 660px tall minimum, and the facts band's padding
lives inside its four cells (34px top, 38px bottom).

### 4.4 Rules

Every line in the design is **1px**. There are four kinds:

1. **Hairline, `--rule`** `rgba(31,36,46,.14)` — between sections, between list rows, under the
   sticky header, around the teacher photographs, around the pay-plan bar.
2. **Accent, 1px `--accent`** — the *first* rule of every list: the top of the first two
   principles, the top of the first course, the top of the timetable, the top of the first two
   testimonials, the top of the first two fee terms. This is how the design says "this list
   starts here" without a heading. Get this wrong and the page loses its structure.
3. **Warm, `--rule-warm`** `rgba(31,36,46,.22)` — the vertical dividers inside the yellow band,
   and the 1px outline around the small colour squares in the timetable.
4. **Dark, `--rule-dark`** `rgba(255,255,255,.14)` — the one rule above the footer legal line.

The only weights above 1px in the entire design: the **3px pink inset** on the pay-plan stop
block (`box-shadow: inset 3px 0 0 var(--pink)`), and the **2px / 2.8px / 1.5px strokes inside
the five SVG marks** (section 6).

Radii: **2px** on buttons, inputs, selects and textareas. **999px** on exactly two things: the
header phone pill and the mobile Menu button. Everything else is square-cornered. Never round a
card, an image, a photo, a block or a section.

---

## 5. The page, section by section

Nine bands and a sticky header, in this order, and no others. Each entry gives the content verbatim (this is the
approved copy; do not rewrite, tighten or "improve" it), the layout rule, and the components
you have to build.

### 5.1 Header — sticky, 92px

**Content.** Wordmark, five links, one phone pill, and a mobile menu.

| Element | Value |
| --- | --- |
| Logo | `alt="Raffles Tuition Centre"`, rendered at `height: 46px` (34px at ≤820). Source is a 669×259 PNG with transparency — see section 11 |
| Nav | `Courses` → `#courses`, `About` → `#approach`, `Timetable` → `#timetable`, `Teachers` → `#teachers`, `Contact` → `#contact`. In this order, even though About sits above Courses on the page |
| Phone pill | `+65 9001 2345` → `tel:+6590012345` |
| Mobile menu | `<details>` + `<summary>Menu</summary>` revealing the same five links, below 820px only |

**Layout.** `position: sticky; top: 0; z-index: 20`. Ground `rgba(255,255,255,.94)` with
`backdrop-filter: blur(6px)`, `border-bottom: 1px solid var(--rule)`. Inner row: flex, height
92px, `gap: 36px`; the logo is `flex: 0 0 auto`, the nav takes `margin-left: auto`.

**Components.**
- Nav link: Inter 500, 12.5px, `letter-spacing: .1em`, uppercase, `padding: 10px 0`, transparent
  1px bottom border that becomes `--accent` on hover. `gap: 34px` between links.
- Phone pill: 13.5px/500, 1px `--accent` border, `border-radius: 999px`, `padding: 13px 20px`,
  violet text; on hover the fill becomes `--accent` and the text white.
- Mobile Menu button: `<summary>` styled as a pill, 11.5px/600, `.14em`, 1px violet border,
  `padding: 9px 15px`; the marker is removed (`::-webkit-details-marker`). The open panel is
  `position: absolute` under the bar, full width, white, with a hairline under it, each link
  13px with a hairline between.

**Do not** add a logo animation, a scroll-shadow, a transparent-to-white header, or a hamburger
icon. The wordmark is the mark.

### 5.2 Hero — the violet field and the photograph

**Layout.** `display: grid; grid-template-columns: 1.02fr .98fr; min-height: 660px;
border-bottom: 1px solid var(--rule)`. The left cell is a flat `--accent` field; the right is a
full-height photograph. Nothing is centred on the page: the copy is left-aligned in its cell
with a 48px left edge and 60px right edge, and every child is capped at 620px.

**Content, verbatim.**

| Slot | Text | Style |
| --- | --- | --- |
| Eyebrow | MOE & Cambridge · Primary & Secondary · Singapore | Inter 600, 11px, `.18em`, uppercase, white |
| H1 (the page's only H1) | `Primary and Secondary <em>Tamil tuition</em> in Singapore` | Fraunces 400, clamp(46, 5.1vw, 76), `.97`, `-.025em`, white; the `<em>` is italic and `--yellow` |
| Standfirst | From Struggles to Success, One Lesson at a Time | Fraunces italic, 22px, white, `margin-top: 22px` |
| Lede | At Raffles Tuition Centre, we believe that every child has the potential to excel when given the right guidance, environment, and support. Established in Singapore, our centre is dedicated to providing high-quality tuition aligned with both MOE and Cambridge curricula. | Inter 400, 17.5px/1.65, `rgba(255,255,255,.95)`, `max-width: 44ch`, `margin-top: 18px` |
| Primary CTA | Enquire about a place → `#contact` | white ground, `--ink` text, 13px/600, `.08em`, uppercase, `padding: 17px 26px`, radius 2px; hover: `--yellow` ground |
| Secondary CTA | See the Saturday timetable → `#timetable` | 13px/600, `.08em`, uppercase, white, 1px `--yellow` bottom border, `padding-bottom: 3px` |
| Photograph | A Tamil lesson in progress: a teacher at the whiteboard and a class of primary students at their desks | 1600×800 source, `object-fit: cover`, `object-position: 52% 45%` |

**Components.** The CTA row is a flex row, `gap: 26px`, `margin-top: 38px`, `flex-wrap: wrap`
(the two CTAs stack rather than overflow at 390). The H1 has `margin-top: 24px` after the
eyebrow.

**Do not** put a gradient on the violet field, an overlay on the photograph, a scroll-down
chevron, or a second photograph.

### 5.3 Facts band — one yellow band

**Layout.** Full bleed `--yellow`. Four equal columns, no gaps: the separation is a 1px
`--rule-warm` right border on each cell except the last, and the inner padding is asymmetric
(`34px 32px 38px 0`, plus `padding-left: 32px` on every cell but the first) so the four figures
sit on the container's rhythm rather than in equal boxes.

| Value | Label |
| --- | --- |
| 5 | Students per class |
| 10 | Lessons per course |
| 1½h | Every Saturday |
| MOE + IGCSE | Curriculum aligned |

Value: Fraunces 400, clamp(25, 2.65vw, 38), line-height 1, `-.02em`, `--ink`. Label: Inter 500,
12px (10.5px at ≤820), `.12em`, uppercase, `rgba(31,36,46,.74)`, `margin-top: 10px`.

**Do not** animate these as counters (one of the four is "MOE + IGCSE" and cannot count), do not
add icons, do not let the band wrap to 3+1 at any width (at ≤820 it becomes a 2×2 with the
bottom two cells carrying a top rule).

### 5.4 Our Approach — five principles with drawn marks

**Section head.** Eyebrow `About us`, H2 `Our Approach`.
Right column, first paragraph: Our goal is not only to help students achieve excellent results, but also to instill confidence, critical thinking, and a love for learning that will benefit them for life.
Then the mission sentence, set in Fraunces italic 19px/1.5 `--ink`: To empower students with knowledge, skills, and confidence through structured, personalised, and results-driven tuition, while instilling a strong love for learning and appreciation of culture.

**Layout.** Two columns, `gap: 0 64px`. Each principle is a row with a `92px` mark plate, then a
24px gutter, then the text. Every row has `border-top: 1px solid var(--rule)` except the first
two, which carry `1px solid var(--accent)`.

**Components.**
- Mark plate: 92×92 (64×64 at ≤820), ground `rgba(82,95,225,.07)`, the SVG at 56×56 (40×40 at
  ≤820), centred. It is a plate, not a circle, not a shadowed tile.
- Number: Fraunces 400, 12px, `.16em`, `--accent`, above the title, in the text column.
- Title: Fraunces 400, 21px/1.25, `-.01em`, `--ink`.
- Body: Inter 15.5px, `--body`, `margin-top: 8px`.

**The five principles, verbatim, with their exact SVG.** These five files are the design's whole
icon system; there is no icon library on this site. Each is a 40×40 viewBox, `aria-hidden="true"
focusable="false"`, drawn at 56px. Copy them in as SVG components; do not redraw, do not
re-export from a design tool, do not swap a stroke for a fill.

**01 — Curriculum-Aligned Teaching**

Lessons are carefully crafted in line with the Ministry of Education (MOE) and Cambridge syllabus.

```svg
<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <rect x="9" y="4" width="22" height="32" fill="none" stroke="#525FE1" stroke-width="2"/>
            <line x1="14" y1="11" x2="26" y2="11" stroke="#525FE1" stroke-width="2"/>
            <line x1="14" y1="16.5" x2="26" y2="16.5" stroke="#525FE1" stroke-width="2"/>
            <line x1="14" y1="22" x2="21" y2="22" stroke="#525FE1" stroke-width="2"/>
            <rect x="14" y="26.5" width="8" height="4.5" fill="#FEC923"/>
          </svg>
```

**02 — Small Group Learning**

Ensuring every student receives personal attention.

```svg
<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <rect x="11" y="15.5" width="18" height="9.5" fill="#525FE1"/>
            <rect x="12.2" y="8.6" width="4.6" height="4.6" fill="#525FE1"/>
            <rect x="17.7" y="8.6" width="4.6" height="4.6" fill="#525FE1"/>
            <rect x="23.2" y="8.6" width="4.6" height="4.6" fill="#525FE1"/>
            <rect x="14.4" y="27" width="4.6" height="4.6" fill="#525FE1"/>
            <rect x="21" y="27" width="4.6" height="4.6" fill="#525FE1"/>
          </svg>
```

**03 — Step-by-Step Guidance**

Simplifying difficult topics into easy-to-understand concepts.

```svg
<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <rect x="5" y="24" width="9" height="9" fill="#525FE1"/>
            <rect x="15.5" y="17.5" width="9" height="15.5" fill="#525FE1"/>
            <rect x="26" y="10" width="9" height="23" fill="#FEC923"/>
            <line x1="3" y1="34.5" x2="37" y2="34.5" stroke="#1F242E" stroke-opacity=".22" stroke-width="1.5"/>
          </svg>
```

**04 — Exam Readiness**

Focused preparation with past-year papers, mock tests, and proven answering techniques.

```svg
<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <rect x="7.5" y="7.5" width="25" height="25" fill="none" stroke="#525FE1" stroke-width="2"/>
            <path d="M13.5 20.5 L18 26 L27 14.5" fill="none" stroke="#E51E69" stroke-width="2.8"/>
          </svg>
```

**05 — Language & Cultural Roots**

For Tamil tuition, we not only teach the language but also promote cultural appreciation.

```svg
<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
            <path d="M20 6.5 C25 13 25 23.5 20 30 C15 23.5 15 13 20 6.5 Z" fill="#2CBBC6"/>
            <path d="M17.4 30.6 C11 29 6.4 23 6 14.5 C12.2 16.4 16.6 22 17.4 30.6 Z" fill="#E51E69"/>
            <path d="M22.6 30.6 C29 29 33.6 23 34 14.5 C27.8 16.4 23.4 22 22.6 30.6 Z" fill="#E51E69"/>
            <line x1="20" y1="30" x2="20" y2="35" stroke="#2CBBC6" stroke-width="2"/>
          </svg>
```

### 5.5 Our Courses — two programmes, real prices

**Section head.** Eyebrow `Programmes`, H2 `Our Courses`. Right column: Two Tamil programmes, both taught in small groups and aligned to the MOE syllabus and the Cambridge curriculum. Primary covers PSLE preparation; Secondary covers O-Level and IGCSE.

**Layout.** Each course is a two-column row, `.85fr 1.15fr`, `gap: 64px`, `padding: 56px 0`,
`border-top: 1px solid var(--rule)`; the first course's rule is `--accent`. The left column holds
the photograph, the title, the price and the four-row spec table; the right column holds the
paragraph, the numbered module list and the link.

**Components.**
- Course photograph: `aspect-ratio: 4/3`, `object-fit: cover`, square corners, no border.
- Course title: Fraunces 30px/1.12, `-.015em`, `margin-top: 26px`.
- Price: Fraunces 34px with the struck original beside it in Inter 17px `--muted`. `<s>` carries a
  visually hidden "usual price" so a screen reader does not read two numbers with no relation.
- Spec table: `<ul>`, four rows, each `display: flex; justify-content: space-between`, 14px,
  `padding: 11px 0`, `border-bottom: 1px solid var(--rule)`; the label is Inter 500 11.5px
  `.04em` uppercase `--muted`, the value is right-aligned.
- Module list: `<ol>` with CSS counters rendered as `01, 02, 03…` in Fraunces 13px `--accent`,
  items 15.5px with `padding: 13px 0 13px 44px` and a hairline under each; the first item also
  carries a hairline above.
- Course link: Inter 600 12.5px `.1em` uppercase, `--accent`, 1px `--accent` bottom border,
  `padding-bottom: 3px`.

**Tamil Tuition Primary (Singapore)**

| | |
| --- | --- |
| Price | $200 (was $300, struck) |
| Photograph alt | Two primary students reading a Tamil workbook together |
| Lessons | 10 per course |
| Each lesson | 90 minutes |
| Capacity | 5 students |
| Level | Primary, all levels |

Copy, verbatim: Our Tamil tuition programme is designed for students in Singapore, covering both MOE syllabus and Cambridge curriculum (IGCSE & A-Levels). We aim to build strong language foundations in grammar, vocabulary, comprehension, essay writing, and oral communication, while fostering confidence and appreciation for Tamil.

Modules, verbatim:

1. Vocabulary Building & Sentence Construction
2. Reading Comprehension & Oral Communication
3. Composition Writing (Narrative & Situational)
4. Practice with MOE Past-Year Papers

Link text: Ask about this course → `#contact`.

**Tamil Tuition Secondary (Singapore)**

| | |
| --- | --- |
| Price | $300 (was $400, struck) |
| Photograph alt | Two secondary students working through a textbook together |
| Lessons | 10 per course |
| Each lesson | 90 minutes |
| Capacity | 5 students |
| Level | Secondary, all levels |

Copy, verbatim: Our Secondary Tamil programme is tailored for students preparing for O-Level Tamil, IGCSE Tamil, and higher secondary assessments. The curriculum builds upon foundational skills and develops advanced proficiency in grammar, comprehension, essay writing, literature appreciation, and oral communication. We place strong emphasis on exam strategies, critical thinking, and confidence in both written and spoken Tamil, aligned with MOE and Cambridge standards.

Modules, verbatim:

1. Advanced Grammar & Vocabulary Development
2. Comprehension & Critical Reading
3. Essay Writing & Situational Tasks
4. Oral Communication & Literature Appreciation
5. Exam Preparation with Past-Year Papers

Link text: Ask about this course → `#contact`.

**Do not** invent a third programme, a term date, a discount, a sibling rate, a trial class or a
registration fee. The two prices are the only numbers on the page that are money.

### 5.6 The timetable — the day bar, then the rows

**Section head.** Eyebrow `Every Saturday`, H2 `The week, in one day`. Right column: All classes run on Saturdays at 7 Hindoo Road, in the same room, one after another. A parent can drop a Primary child at ten and a Secondary child at half past eleven, and collect both in the afternoon.

**Layout.** The day bar sits above the rows with `margin-bottom: 44px` (30px at ≤820). The rows
are a `190px 1fr auto` grid, `gap: 24px`, `padding: 22px 0`, hairline under each except the last,
and a `1px solid var(--accent)` rule above the first.

**The day bar.** One proportional bar from 10:00 to 17:00. A flex track, `gap: 4px`, `height: 80px`
(28px at ≤820, gap 3px). Each block is `flex` proportional to its minutes, `padding: 10px 13px`,
`min-width: 0`, `overflow: hidden`, with the start time top-left and the name bottom-left in
Inter 500 11px `.09em` and Inter 600 11.5px `.12em` uppercase. The last block also shows its end
time, top-right.

| Block | Minutes (flex) | Ground | Text |
| --- | --- | --- | --- |
| Primary (10:00) | 90 | `--accent` | `white` |
| Secondary (11:30) | 90 | `--teal` | `--ink` |
| Lunch (1:00) | 60 | `--field` + 1px inset `--rule` | `--muted` |
| Junior College (2:00) | 90 | `--pink` | `white` |
| Practice (3:30) | 90 | `--yellow` | `--ink` |

The bar carries the whole day as one `role="img"` with this exact `aria-label`: "One Saturday, from ten to five: Primary 10:00 to 11:30, Secondary 11:30 to 1:00, lunch 1:00 to 2:00, Junior College 2:00 to 3:30, additional practice 3:30 to 5:00."
At ≤820 the block labels are hidden and the bar becomes a 28px colour strip; the rows below it
carry the labels, so nothing is lost — but the `aria-label` must stay.

**The rows.** Time in Fraunces 19px (17px at ≤820) with `tabular-nums`; class in Inter 500 17px;
note in Inter 600 11.5px `.12em` uppercase `--muted`, `white-space: nowrap`. Each row has a 9×9
colour square before the time, with a 1px `rgba(31,36,46,.16)` outline, in the same colour as its
day-bar block. The lunch row is `--muted` text, italic Fraunces for the class name.

| Time | Class | Note | Key colour |
| --- | --- | --- | --- |
| 10:00 – 11:30 | Primary | MOE Tamil | `--accent` |
| 11:30 – 1:00 | Secondary | O-Level / IGCSE Tamil | `--teal` |
| 1:00 – 2:00 | Lunch break | — | `#C9CBDD` |
| 2:00 – 3:30 | Junior College | A-Level / IB Tamil | `--pink` |
| 3:30 – 5:00 | Additional Practice / Revision | — | `--yellow` |

**Do not** add a date, a term, a holiday, a "book this class" button, or a Sunday. The centre
teaches on Saturdays; that is the entire schedule.

### 5.7 Teachers — five photographs, five names

**Section head.** Eyebrow `Your teachers`, H2 `Our Best Instructors`. Right column: Our tutors are experienced, passionate, and dedicated educators who have successfully guided students across different levels. They bring both subject expertise and a nurturing approach to ensure every child learns effectively and enjoys the process.

**Layout.** `repeat(5, 1fr)`, `gap: 24px`; two columns at ≤1000. Each is a `<figure>`: a
`4/5` photograph box (white ground, 1px hairline), then the name and the role.

**Components.** Name: Fraunces 18px/1.25, `-.01em`, `margin-top: 16px`. Role: Inter 600 11px
`.14em` uppercase `--muted`, `margin-top: 6px`.

| Name | Role | Portrait alt |
| --- | --- | --- |
| Rajamohan Marudhan | Tamil Teacher | `alt="Rajamohan Marudhan"` |
| Suganthi Angelin Mary | Tamil Teacher | `alt="Suganthi Angelin Mary"` |
| Priya Devi | Mathematics Teacher | `alt="Priya Devi"` |
| Karthik Rajan | Science Teacher | `alt="Karthik Rajan"` |
| Lakshmi Krishnan | English Teacher | `alt="Lakshmi Krishnan"` |

No bios, no qualifications, no years of experience, no subject tags beyond the role. The centre
has not published them and they must not be invented. Do not crop the portraits to circles, do
not duotone them, do not add a hover zoom.

### 5.8 What parents tell us — the one pale band

**Section head.** Eyebrow `Student feedback`, H2 `What parents tell us`. Right column: Six remarks from the parents and students who sit in these classes, in their own words.

**Layout.** The whole section is `--field`. Two columns, `gap: 0 64px`, three rows of two. Each
quote is a `<blockquote>` with `border-top: 1px solid var(--rule)`, `padding: 30px 0 34px`; the
first two carry `--accent`. Quote text is Fraunces 21px/1.48 `-.01em` `--ink` (19px at ≤820).
Attribution is a `<footer>`: the speaker in Inter 600 11.5px `.13em` uppercase `--ink` on its own
line, the context beneath it in `--muted`.

The six, verbatim, in this order:

> “My daughter used to struggle with Tamil composition and oral. After just a few months in this programme, she not only improved her grades but also became more confident in speaking Tamil at home. The small group classes really helped her get personalised attention.”
>
> **Parent of P6 Student** · PSLE Tamil · Central, SG

> “The teacher explained grammar and essay writing in a way that finally made sense to me. The past-year paper practice was very helpful—I went from borderline passes to a solid B within a term!”
>
> **Secondary 3 Student** · O-Level Tamil · Central, SG

> “My son always had difficulty expressing his ideas in writing. This programme gave him step-by-step methods for planning and writing stories. Now, his school teacher has praised his composition writing, and his confidence has grown so much.”
>
> **Parent of Primary 5 Student** · Central, SG

> “The comprehension strategies I learnt here really improved my scores. I now know exactly how to identify key points and structure my answers. The teacher’s feedback on my essays was very detailed and useful for my exams.”
>
> **Secondary 4 Student** · IGCSE English

> “My daughter used to panic whenever she saw word problems. Here, she learnt model-drawing and other problem-solving strategies. Her confidence has improved tremendously, and she actually enjoys solving Maths questions now.”
>
> **Parent of Primary 6 Student** · PSLE Maths

> “Before joining, I was constantly failing my Algebra. The teacher broke down every step clearly and gave me lots of practice with exam questions. I just got my mid-year results—I passed with a B, my best grade in years!”
>
> **Secondary 3 Student** · O-Level Maths

These are the centre's real testimonials. Do not edit a word, do not trim for length, do not
add a star rating, a date, a photo or a name. Do not add a seventh.

### 5.9 Fees — the payment bar, then four terms

**Section head.** Eyebrow `Fees`, H2 `Fee & Termination Policy`. Right column: Nothing is locked in. One month is paid at enrolment, the rest month by month, and a week’s notice is all it takes to stop.

**The pay plan.** A single row inside a 1px hairline box, on white: three month cells, a dashed
connector, a stop cell. The paid month is `--accent` with white text; the unpaid months are white
with a hairline right border; the stop cell is `--field` with `box-shadow: inset 3px 0 0 var(--pink)`
and takes 32% of the row. Cell padding `22px 20px`; label Fraunces 19px; sub-label Inter 600
10.5px `.13em` uppercase `--muted` (and `rgba(255,255,255,.92)` on the paid month — see 2.3).
The connector is a 64px cell with a `1px dashed rgba(31,36,46,.32)` top border, vertically
centred.

| Cell | Sub-label | Treatment |
| --- | --- | --- |
| Month 1 | At enrolment | `--accent`, white text |
| Month 2 | Monthly | white, hairline right |
| Month 3 | Monthly | white, hairline right (hidden at ≤820) |
| Stop | 1 week’s notice | `--field`, 3px pink inset, 32% width |

**The four terms.** Two columns, `gap: 0 64px`; each term is `40px 1fr`, `gap: 12px`,
`padding: 22px 0`, hairline above (the first two `--accent`), 16px text, the number in Fraunces
14px `--accent`.

| № | Term |
| --- | --- |
| 01 | Parents are required to pay one month’s tuition fees upfront at the time of enrolment. |
| 02 | Subsequent fees can be topped up on a monthly basis. |
| 03 | There is no long-term commitment – parents may choose to discontinue at any time. |
| 04 | To terminate tuition, simply notify the centre at least 1 week in advance. |

**Do not** state a fee period that is not in the copy (see the open item in section 10), do not
add a deposit, a registration fee, a sibling discount or a refund policy, and do not turn this
into a pricing table with a recommended plan.

### 5.10 Enquiry and footer — the dark band

**Layout.** Full bleed `--dark`, `padding: 88px 0 40px`, two columns `1.2fr 1fr`, `gap: 64px`
(one column at ≤1000). The left column is the invitation and the form; the right is the three
address blocks. The legal line sits below both, above a `--rule-dark` hairline, `margin-top: 70px`.

**Content.** Eyebrow `Visit us` in `--teal`. H2 `Come and see a Saturday class.`, white, clamp(30, 3.4vw, 46), `max-width: 20ch`. Then: Tell us your child’s level and the exam they are preparing for, and we will reply with the class that fits.

**The form.** Two columns, `gap: 16px`, `max-width: 540px`, `margin-top: 30px`; one column at
≤1000. Every field has a permanent visible label — never a placeholder standing in for a label.

| Field | Label | Control |
| --- | --- | --- |
| `a-name` | Parent’s name | `<input>` |
| `a-phone` | Phone or email | `<input>` |
| `a-level` | Child’s level | `<select>` with options below |
| `a-msg` | What would you like to ask? | `<textarea>` |

Select options, verbatim: Primary (MOE Tamil), Secondary (O-Level / IGCSE), Junior College (A-Level / IB), Not sure yet.
Button: `Send enquiry`, full width, `--yellow` ground, `--ink` text, Inter 600 12px `.12em`
uppercase, `padding: 16px`; hover white ground.

Field styling: label Inter 600 10.5px `.15em` uppercase `#A5A6AA`, `margin-bottom: 7px`; control
ground `#24242F`, 1px `rgba(255,255,255,.2)` border, radius 2px, `padding: 12px`, Inter 15px white,
`color-scheme: dark`; textarea `min-height: 84px`, `resize: vertical`; focus `outline: 2px solid
var(--yellow); outline-offset: 1px`.

**The form posts nowhere.** `action="#"` and `method="post"` in the static build. In React keep
it a controlled form with `onSubmit` prevented and a comment saying it is not wired. Do not fake a
success message.

**The address column.** Three `<address>` blocks, each with a label in Inter 600 11px `.16em`
uppercase `--teal`, then the content in Inter 16px/1.8 `--on-dark`:
- **Campus** — 7 Hindoo Road Singapore 209108
- **Contact** — +65 9001 2345 hello@rafflestuition.sg
- **Classes** — Saturdays, 10:00 – 17:00

The phone number and the mailbox are links (`tel:+6590012345`, `mailto:hello@rafflestuition.sg`),
underlined on hover, not otherwise.

**Legal.** Left: `Raffles Tuition Pte Ltd © 2026. All rights reserved.`. Right: the static build carries
`Design direction A · The Prospectus` — **that is a working label, not client copy. Remove it in
production** and leave the copyright line alone. 12px `#96999F`, flex row, `space-between`,
wrapping to a column at ≤820.

---

## 6. The drawn illustration system

The page has no photographs of icons, no icon font, no icon library. Everything that is not type,
a rule or a photograph is drawn in flat SVG or built from CSS boxes. Three systems:

### 6.1 The five principle marks

Construction rules, all five:

- Canvas: `viewBox="0 0 40 40"`, no width/height attributes, rendered at 56×56 (40×40 at ≤820),
  inside a 92×92 plate of `rgba(82,95,225,.07)`.
- Geometry: a 40-unit grid with a 5-unit margin. Nothing touches the edge except the baseline
  rule in mark 03, which runs 3→37.
- Fills only for solids, strokes only for outlines. **Never mix a stroke and a fill on the same
  shape.** Strokes are `2` units for violet outlines and `2.8` for the one pink check; the baseline
  in mark 03 is `1.5` at `--ink` with `stroke-opacity: .22`.
- Colour is semantic, not decorative: violet is the structure, yellow is the goal or the gain,
  pink is the check or the culture leaf, teal is the leaf. Never recolour a mark to fit a hover.
- `aria-hidden="true" focusable="false"` on every one; the meaning is in the title beside it.

The five, in order: 01 a document with three ruled lines and a yellow highlight (curriculum);
02 one solid bar with five squares above and below (five students); 03 three bars rising, the
tallest yellow, on a baseline (step by step); 04 a violet square with a pink tick (exam
readiness); 05 a teal centre leaf between two pink side leaves on a teal stem, drawn from the
geometry of the centre's own logo — the three leaves above the open book. That last one is the
only mark that quotes the brand, and it must keep those proportions. Exact markup is in 5.4.

### 6.2 The day bar

A proportional bar, not a chart: five CSS blocks in a flex track, widths from minutes
(90 / 90 / 60 / 90 / 90), a 4px gap, square corners, no axis, no gridlines, no legend of its own
(the timetable rows beneath are the legend, matched by colour). The only text inside is the start
time and the block name, and the last block's end time. It is a picture of the day, so it carries
one `role="img"` and one `aria-label` (text in 5.6) rather than exposing five divs to a screen
reader.

### 6.3 The pay-plan bar

A bar that visibly stops: three month cells, then a dashed connector, then a stop cell that takes
32% of the width and carries a 3px pink inset on its left edge. The dashes are the honest part —
they say "this is where the commitment ends". Do not animate it into a progress bar, do not fill
the stop cell, do not add a fourth month.

### 6.4 The small marks

The 9×9 colour squares before each timetable time (1px outline at `rgba(31,36,46,.16)`), the
numbered counters in the module list and the fee terms (Fraunces, `--accent`), and the dashed
connector. Nothing else is drawn.

### 6.5 The three additional drawn marks

Drawn in the same hand as the five principle marks in 6.1: `viewBox="0 0 40 40"`, no
width/height attributes, 5-unit outer margin (geometry inside `5..35`), single stroke weight `2`
matching the violet outlines in 6.1, default `butt` linecap, `fill="none"` on outlines, solid
fills only for the existing accent colours (`--pink`, `--accent`), and `aria-hidden="true"
focusable="false"`. Stored as inline SVG React components beside the five marks in
`src/components/marks/` so strokes inherit `currentColor`.

1. **`classroom-plan.svg`** (`ClassroomPlanMark.tsx`) — a plan view: a room outline (`30×30`),
   one desk line across the middle, five seats drawn as small open squares (three above, two
   below, echoing mark 02), one seat marked in `--pink`. Used in the Approach band.
2. **`map-fragment.svg`** (`MapFragmentMark.tsx`) — an abstract street diagram of five lines at
   right angles, one `--accent` dot, and a hairline leader to the label `"7 Hindoo Road"`. Not a
   real map, no tiles, no Google embed. Used beside the Campus address in the footer.
3. **`tamil-specimen.svg`** (`TamilSpecimenMark.tsx`) — one Tamil letter (`அ`) drawn as a
   large single-weight outline vector specimen rather than set in a font. Used in the hero's
   outer margin at `1024px` and above, hidden below it.

---

## 7. Motion — the GSAP specification

The static build has **no motion at all**; this section is the motion system written for the React
build, and it is deliberately small. The design is a prospectus: things settle into place once,
they do not loop, bounce, parallax or follow the cursor. Everything below fires **once**, when
its band comes into view, and never reverses.

Stack: `gsap` 3.12 or later, plus `ScrollTrigger` (both free, from npm). No other animation
library, no smooth-scroll library, no Lottie, no SplitText dependency (the H1 animates as a
block; if SplitText is available, split by **line** only).

### 7.1 The animations

| # | Name | Trigger | What moves | Duration | Ease | Stagger |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `hero.enter` | on mount, no ScrollTrigger | eyebrow → H1 → standfirst → lede → CTA row: `y: 24 → 0`, `opacity: 0 → 1` | 0.9s each | `power3.out` | 0.09s |
| 2 | `hero.photo` | on mount, `delay: 0.15` | the hero `<img>`: `scale: 1.06 → 1`, `opacity: .9 → 1` | 1.4s | `power2.out` | — |
| 3 | `facts.rise` | `.facts`, start `top 88%` | each `.fact b` then `.fact span`: `y: 16 → 0`, `opacity: 0 → 1` | 0.6s | `power2.out` | 0.07s |
| 4 | `head.reveal` | each `.sec__head`, start `top 82%` | eyebrow+H2 as one group, then the paragraph: `y: 18 → 0`, `opacity: 0 → 1` | 0.7s | `power2.out` | 0.1s |
| 5 | `rule.draw` | the list that owns it, start `top 85%` | the **accent** first-rule of that list: `scaleX: 0 → 1`, `transform-origin: left` | 0.8s | `power2.inOut` | — |
| 6 | `rows.rise` | each list, start `top 85%` | principle rows / course spec rows / timetable rows / fee terms: `y: 14 → 0`, `opacity: 0 → 1` | 0.5s | `power2.out` | `each: 0.06, amount: 0.4` |
| 7 | `daybar.fill` | `.daybar`, start `top 80%` | each block: `clipPath: inset(0 100% 0 0) → inset(0 0% 0 0)` | 0.7s | `power3.inOut` | 0.08s |
| 8 | `payplan.advance` | `.payplan`, start `top 82%` | timeline: months clip left→right, then the dashed connector `scaleX: 0 → 1`, then the stop cell `x: -14 → 0`, `opacity: 0 → 1` | 0.55 / 0.4 / 0.5 | `power2.out`, `power2.inOut`, `power2.out` | 0.1s on the months |
| 9 | `teachers.in` | `.teachers`, start `top 85%` | each `<figure>`: `y: 22 → 0`, `opacity: 0 → 1` | 0.6s | `power2.out` | 0.07s |
| 10 | `quotes.in` | `.feedback`, start `top 85%` | each `<blockquote>`: `y: 16 → 0`, `opacity: 0 → 1` | 0.6s | `power2.out` | 0.07s |
| 11 | `close.in` | `.close`, start `top 85%` | the H2 group, then the form: `y: 18 → 0`, `opacity: 0 → 1` | 0.6s | `power2.out` | 0.08s |
| 12 | `h1.lines` | on mount, with `hero.enter` | H1 lines via `SplitText` (`type: "lines"`): `y: 24 → 0`, `opacity: 0 → 1` | 0.9s each | `power3.out` | 0.09s |
| 13 | `rules.draw` | each list, start `top 85%` | every row divider inside the list: `scaleX: 0 → 1`, `transform-origin: left` | 0.4s | `power2.inOut` | 0.06s |
| 14 | `paper.grain` | static (no trigger, not animated) | `--grain` `::after` layer on `.hero__copy` at `opacity: .04` | — | — | — |

Every ScrollTrigger is `{ trigger, start, once: true }`. Nothing fires above the fold except
`hero.enter`, `h1.lines` and `hero.photo`. The header does not animate at all.

### 7.2 What the motion must not do

- No animation on the header, the logo, the nav or the phone pill beyond the CSS hover
  transitions already specified (`border-color .18s`, `background .18s`, `color .18s`).
- No counters on the facts band: "MOE + IGCSE" is not a number.
- No width/height/margin animation (layout thrash). Bars animate with `clip-path` or `scaleX`.
- No `filter: blur`, no colour animation, no parallax, no scroll-jacking, no marquee, no
  autoplay, no cursor follower, no element that loops.
- No character-by-character reveal on the serif H1; it is a headline, not a logo. (Line-by-line
  reveal via `SplitText` is permitted under row 12 `h1.lines`.)
- No two animations on the same element, and no animation longer than 1.4s. (`rules.draw`
  animates the divider `<span>` separately from `rows.rise`, so it never delays the row text.)
- Nothing that delays the H1: it must be painted in the first frame (no `opacity: 0` in the
  initial HTML unless GSAP sets it back within the same tick, and never on the H1 before the
  first paint — set the initial state with a `gsap.set()` inside the same effect that animates
  it, or use a `from()` tween).
- Static paper grain (`--grain`) is a non-animated CSS texture layer, permitted as row 14.

### 7.3 The pattern

One context per component, reverted on unmount, refreshed after fonts load:

```tsx
useEffect(() => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({
        scrollTrigger: { trigger: barRef.current, start: 'top 80%', once: true },
      }).from(blockRefs.current, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 0.7,
        ease: 'power3.inOut',
        stagger: 0.08,
      });
    });
    return () => mm.revert();
  }, rootRef);
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  return () => ctx.revert();
}, []);
```

### 7.4 Reduced motion

Under `(prefers-reduced-motion: reduce)`: create no tweens and no ScrollTriggers, and leave every
element in its final state (the CSS default, since all initial states are set by GSAP, not by
CSS). In CSS, `@media (prefers-reduced-motion: reduce){ html { scroll-behavior: auto } }` so the
anchor links jump instead of gliding. The page must be complete and readable with motion off —
test it by emulating the preference, not by deleting the tweens.

### 7.5 The three motion additions

Rows 12 to 14 in 7.1 extend the prospectus motion without altering any existing animation:

- **12. `h1.lines`** — reveals the hero H1 by line (never by character) via GSAP `SplitText`
  (`type: "lines"`), `y: 24 → 0`, `opacity: 0 → 1`, `0.9s`, `power3.out`, `0.09s` stagger,
  starting on mount alongside `hero.enter` and reverted on cleanup. The H1 remains painted on the
  first frame (`gsap.from()` only, no hidden initial HTML).
- **13. `rules.draw`** — draws every row divider inside a list (`principles`, `course__specs`,
  `tt`, `terms`) left to right using `scaleX: 0 → 1`, `transform-origin: left`, `0.4s`,
  `power2.inOut`, `0.06s` stagger, sharing the list's `top 85%`, `once: true` trigger without
  delaying `rows.rise`.
- **14. `paper.grain`** — static texture, not animated. Defined as `--grain` in 2.1 (SVG
  `feTurbulence fractalNoise`, `baseFrequency=".8"`, `numOctaves="3"`, `feColorMatrix` mapped to
  alpha only) and layered as `.hero__copy::after` at `opacity: .04`, `pointer-events: none`,
  above the flat `--accent` field and below `.hero__inner`.

---

## 8. Responsive

Two breakpoints, `max-width: 1000px` and `max-width: 820px`. There is no third and no
mobile-first inversion: the desktop layout is the design, and the two queries are its collapse.

### 8.1 What is true at each width

| At 1440 | At 1024 | At 768 | At 390 |
| --- | --- | --- | --- |
| Full desktop layout | Still desktop: 2-col hero, 4-across facts, 5-across teachers, 190px timetable column. Nothing from either query applies | Both queries apply: 1-col hero with the photo on top, 2×2 facts, 1-col principles, 2-col teachers, 1-col quotes and fees, 1-col footer, mobile menu | Same as 768, with the day-bar labels hidden and the third month of the pay plan removed |

### 8.2 The collapse, rule by rule

**At ≤1000px**
- Hero becomes one column; the photograph moves above the copy (`order: -1`, height 340px, hairline
  under it) and the copy keeps 44px/48px padding.
- Section head becomes one column, `gap: 24px`, `margin-bottom: 40px`.
- Course becomes one column, `gap: 28px`, `padding: 40px 0`; the left column itself becomes two
  columns so the photo sits beside the title and price, with the spec table under the title.
- Teachers become two columns.
- Footer becomes one column; the form becomes one column at full width.

**At ≤820px**
- Container padding 22px; header 66px; nav links and the phone pill are hidden and the
  `<details>` menu appears.
- H1 `clamp(36px, 10.2vw, 46px)`; hero photo 270px; hero copy padding 44px 22px 48px; lede 16.5px.
- Sections pad 60px; facts become 2×2 with a top rule on the bottom two cells; principles one
  column with every row hairline (the first keeps the accent); the mark plate shrinks to 64px.
- Timetable rows become `1fr auto`: time on the left of row 1, the note on the right of row 1,
  the class name full width on row 2, `padding: 18px 0`.
- Quotes and fee terms become one column, and only the *first* of each keeps the accent rule.
- The day bar becomes a 28px strip with 3px gaps and no labels.
- The pay plan compresses: month labels lose their sub-labels, the third month is removed, the
  stop cell grows to 38%, the connector becomes a flexible 20px, and the stop sub-label drops to
  8.5px on two lines. Nothing in it may be `nowrap` except the month names.
- Footer pads 60px 0 32px; the legal line becomes a column with 8px gaps.

### 8.3 What must never happen

- **Horizontal scroll at any width.** The day bar's blocks need `min-width: 0` and the track needs
  `overflow: hidden`; the timetable's note needs `white-space: nowrap` but its column needs
  `min-width: 0`; the hero photograph needs `overflow: hidden` on its figure.
- **Day-bar labels colliding.** They are removed at 820 and below. Between 821 and 1000 the
  "Junior College" block is about 150px wide and the label must ellipsis, not wrap.
- **The facts band wrapping to 3 + 1.** At 820 it is exactly 2×2, with the bottom two cells
  carrying the top rule and the right cell losing its right border.
- **The hero H1 overflowing its cell.** It wraps to four lines at 1440 and five at 390; it must
  never clip, never hyphenate, and never push the CTAs out of the 660px band.
- **Teacher names colliding into a 6th column or wrapping to three lines.** Five across at 1440,
  two at 768, two at 390.
- **The course title or price wrapping badly.** At 1440 the Secondary title takes two lines
  ("Tamil Tuition Secondary / (Singapore)") — that is the design, keep it; do not shrink the
  type to fit one line.
- **The sticky header overlapping an anchor target.** Add `scroll-margin-top: 100px` to every
  `section[id]` (and `#contact` on the footer).

---

## 9. Accessibility

Target: WCAG 2.1 AA, checked rather than assumed.

**Structure.** One `<h1>` (the hero). One `<h2>` per band (six) plus the footer's `<h2>`. `<h3>`
for the five principles, the two course titles and the five teacher names. Nothing skips a level.
The quote attributions are not headings. `header`, `main`, `section`, `footer`, `nav` are real
landmarks; the primary nav is `<nav aria-label="Primary">`.

**Skip link.** First focusable element: "Skip to content" → `#top`, visually hidden until
focused. The static build has a `.sr` utility but no skip link; add it.

**Focus.** The static build styles focus on the form fields only. Add:
`a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--accent);
outline-offset: 3px; border-radius: 2px }` on light, and the same in `--yellow` inside the footer
(`.close :focus-visible`). Form fields keep their 2px yellow outline with 1px offset. Never
`outline: none` without a replacement.

**Hit areas.** 44×44px minimum. The static build's mobile Menu summary is about 33px tall — give
it `min-height: 44px`, `display: inline-flex; align-items: center`. Nav links get their 44px from
padding, not from a taller bar.

**Form.** Every control has a permanent visible `<label for>`. The four ids are `a-name`,
`a-phone`, `a-level`, `a-msg`; keep them. No placeholder-as-label. The button is
`type="submit"`. Since the form is not wired, do not add `aria-live` announcements that claim a
send.

**Images.** Logo: `alt="Raffles Tuition Centre"` on the home link, which also carries
`aria-label="Raffles Tuition Centre, home"`. Hero: the descriptive sentence in 5.2 — it describes
the teaching, not the file. Course photographs: the sentences in 5.5. Teacher portraits: the
teacher's name and nothing else. Never `alt="image of"`, never a filename, never empty for a
meaningful photograph.

**Decorative SVG.** All five marks: `aria-hidden="true" focusable="false"`. The day bar:
`role="img"` with the one `aria-label` in 5.6. The colour squares in the timetable:
`aria-hidden="true"` (colour is redundant; the note text carries the meaning).

**Prices.** The struck original is `<s>` with a visually hidden "Usual price" before it, so it
reads as "$200, usual price $300".

**Contrast.** Every pair is measured in 2.3. Two things to hold: the paid month's sub-label at
`rgba(255,255,255,.92)` (4.62:1), and nothing in `--teal` or `--yellow` as text on white.

**Motion.** The reduced-motion path in 7.4 is part of AA, not an extra.

**Zoom.** 200% at 1440 must not clip: the layout collapses to the 820 rules at 720 CSS px, which
is the one-column layout, so check that width explicitly.

---

## 10. Content rules, and the placeholders that must stay

**Nothing is invented.** No third programme, no term dates, no discounts, no sibling rate, no
registration fee, no qualifications or years of experience for the teachers, no seventh
testimonial, no award, no "since 20XX", no student totals beyond the four facts, no copy that
claims a result. If a section needs a fact the copy does not contain, the answer is the comment,
not a plausible number.

**These comments stay in the code, next to the thing they qualify:**

| Marker | Where | What it says, and what the build must do |
| --- | --- | --- |
| `AUDIT #1` | header phone pill, and the footer contact block | The live site displays +65 9001 2345 but its own link dials a different number. Display kept, `tel:+6590012345` used. **Keep the comment; do not change either value.** |
| `AUDIT #21` | under both course prices | The period the rate covers, and the lessons it includes, are not stated on the current site. **Keep the comment. Do not add "per month", "per term" or "per course" anywhere.** |
| `AUDIT #18 / #19` | inside both course spec lists | The site's "Duration 6 hours" and "Delivery Private 1-1" contradict the 90-minute Saturday class and the 5-student capacity, so they are omitted. **Keep the comment; do not reinstate either claim.** |
| `AUDIT #4` | footer contact block | `hello@rafflestuition.sg` is the only real address; `info@email.com` and `info@website.com` are theme placeholders. **Keep the comment; the placeholder addresses must not appear anywhere.** |
| `AUDIT #10` | the enquiry form | Every field keeps a permanent visible label. **Keep the comment; do not swap labels for placeholders.** |

**The fee period is the one open fact a parent needs.** It is not in the approved copy, so the
page shows the price without a period and the comment explains why. Do not resolve it by
guessing; if the centre supplies it, it goes into the copy, the comment goes, and this line goes.

**Two things to remove in production:** the footer's "Design direction A · The Prospectus" label,
and the `action="#"` on the form once it is wired to a real endpoint.

---

## 11. Assets

All nine images are inlined as data URIs in the static build. Extract them, give them semantic
names, and serve them as files (the page should not carry 1.3MB of base64 in its HTML).

| Asset | Source size | Where | Alt |
| --- | --- | --- | --- |
| `logo.png` | 669×259, PNG with transparency, 28KB | header, rendered at 46px height (34px at ≤820) | "Raffles Tuition Centre" |
| `hero-lesson.jpg` | 1600×800 | hero, right cell, `object-position: 52% 45%` | the hero sentence in 5.2 |
| `course-primary.jpg` | 1200×900 (4:3) | course 1 | the course-1 sentence in 5.5 |
| `course-secondary.jpg` | 1200×900 (4:3) | course 2 | the course-2 sentence in 5.5 |
| `teacher-rajamohan-marudhan.jpg` | 560×700 (4:5) | teacher 1 | "Rajamohan Marudhan" |
| `teacher-suganthi-angelin-mary.jpg` | 560×700 | teacher 2 | "Suganthi Angelin Mary" |
| `teacher-priya-devi.jpg` | 560×700 | teacher 3 | "Priya Devi" |
| `teacher-karthik-rajan.jpg` | 560×700 | teacher 4 | "Karthik Rajan" |
| `teacher-lakshmi-krishnan.jpg` | 560×700 | teacher 5 | "Lakshmi Krishnan" |

**The three photographs are stock stand-ins, not the centre's own room or its own lessons.** Keep
the crops and the alt text, but do not caption them as "our classroom", do not name a person in
them, and expect them to be swapped for the centre's own photography — the layout is built to
survive that swap without changes.

**Fonts.** Fraunces variable (wght 100–900), roman and italic; Inter variable (wght 100–900).
Self-host as woff2, `font-display: swap`, preload the Fraunces roman and the Inter regular. Only
Fraunces 400 (roman + italic) and Inter 400/500/600 are used, so a static subset of those weights
is acceptable if the variable files are too heavy.

**No external requests.** No Google Fonts CDN, no analytics, no map embed, no icon CDN, no
hotlinked image. The only network calls are the page's own assets and fonts.

---

## 12. Do not

The mistakes an agent makes on this design when it is not told:

1. **No gradients.** Not on the hero, not on the footer, not on a button. The hero is flat
   `--accent`; the centre's own gradient cannot carry white type.
2. **No stock icons.** No Lucide, no Heroicons, no Font Awesome, no emoji. The five SVGs in 5.4
   are the entire icon set.
3. **No shadows.** No `box-shadow` on anything except the pay plan's 3px pink inset. The design
   separates with hairlines, not elevation.
4. **No rounded-everything.** 2px on controls, 999px on the phone pill and the Menu button,
   square everywhere else. Never round a card, an image, a photo, a block or a section.
5. **No cards.** There is no card component on this page and adding one breaks the prospectus.
6. **No purple that is not `#525FE1`.** No `#7C3AED`, no `#6D28D9`, no Tailwind violet, no
   lavender accents, no purple-tinted shadows.
7. **No second dark band.** `--dark` is the footer and only the footer.
8. **No second yellow band.** Yellow appears once as a ground (the facts band), once as a button
   (the pay plan), and as fills inside the marks.
9. **No lorem, no invented copy, no invented numbers, no invented testimonials, no placeholder
   names.** The copy in section 5 is the copy.
10. **No placeholder-as-label** in the form, and no fake success state.
11. **No carousel, marquee, accordion, tab switcher, modal, cookie banner, chat widget or
    scroll-jacking.** One page, ten blocks, no interaction except the menu, the form and the
    anchor links.
12. **No CSS framework that renames the tokens.** No Tailwind default palette, no component
    library, no utility soup. The tokens in 2.1 are the vocabulary.
13. **No animation beyond section 7.** No parallax, no blur, no colour tweens, no counters, no
    looping anything.
14. **No invented section.** The page is exactly the ten blocks in section 5, in that order.

---

## Appendix A — file structure and the CSS the build starts from

```
src/
  main.tsx
  App.tsx
  styles/
    tokens.css        /* section 2.1, verbatim */
    base.css          /* reset, body, h1-h3, a, img, :focus-visible, reduced motion */
    layout.css        /* .wrap, .band, .band--field, section padding, scroll-margin-top */
  components/
    Header.tsx        /* logo, nav, phone pill, mobile <details> */
    Hero.tsx
    FactsBand.tsx
    SectionHead.tsx   /* eyebrow + h2 + right column slot */
    Approach.tsx      + marks/ (five SVG components)
    Courses.tsx
    Timetable.tsx     + DayBar.tsx
    Teachers.tsx
    Testimonials.tsx
    Fees.tsx          + PayPlan.tsx
    Enquiry.tsx       /* form + address blocks + legal */
  lib/useGsap.ts      /* context + revert + fonts-ready refresh */
  assets/             /* the nine images, fonts */
public/
DESIGN.md
AGENTS.md
```

Naming: one component per band, one CSS file per band next to it (`Hero.module.css` or plain
`hero.css` — either is fine, but pick one and stay with it). Class names carry the band, not the
look: `.hero__copy`, `.fact`, `.principle__mark`, `.course__specs`, `.tt`, `.quote`, `.payplan__mo`.

The base CSS every band assumes:

```css
*, *::before, *::after { box-sizing: border-box }
html { -webkit-text-size-adjust: 100%; scroll-behavior: smooth }
body {
  margin: 0; background: var(--paper); color: var(--ink);
  font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-size: 17px; line-height: 1.65;
  -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility;
}
img { max-width: 100%; display: block }
a { color: inherit }
h1, h2, h3, h4 { font-family: Fraunces, Georgia, "Times New Roman", serif; font-weight: 400; margin: 0 }

.wrap { max-width: 1280px; margin: 0 auto; padding: 0 48px }
.band { padding: 96px 0; border-bottom: 1px solid var(--rule) }
.band--field { background: var(--field) }
section[id], footer[id] { scroll-margin-top: 100px }

.eyebrow {
  font-family: Inter, sans-serif; font-size: 11px; font-weight: 600;
  letter-spacing: .18em; text-transform: uppercase; color: var(--muted);
}
.sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}

@media (max-width: 1000px) { .wrap { padding: 0 48px } }
@media (max-width: 820px) {
  .wrap { padding: 0 22px }
  .band { padding: 60px 0 }
}
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } }
```

