---
name: Flame Wise Tattoo Collective
description: A clean, premium studio site where the artists and their work lead, orange marks the booking step and ficus green every other action.
colors:
  flame: "#DF620C"
  flame-deep: "#B9510A"
  flame-ink: "#9A4309"
  flame-tint: "#FCEEE4"
  flame-tint-hover: "#F9E2D2"
  ficus: "#39553F"
  ficus-tint: "#DEF1E1"
  ficus-tint-hover: "#CEE8D2"
  ink: "#292525"
  ink-soft: "#44403C"
  ink-muted: "#57534E"
  ink-faint: "#78716C"
  paper: "#FFFFFF"
  well: "rgb(41 37 37 / 0.06)"
  well-hover: "rgb(41 37 37 / 0.1)"
typography:
  display:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "84px"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.005em"
  display-tablet:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "64px"
    fontWeight: 400
    lineHeight: 1.02
  display-phone:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "56px"
    fontWeight: 400
    lineHeight: 1.02
  initial:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "88px"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "52px"
    fontWeight: 400
    lineHeight: 1
  headline-phone:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "44px"
    fontWeight: 400
    lineHeight: 1
  headline-compact:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.02
  headline-compact-phone:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.02
  question:
    fontFamily: "Jost, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.375
  year:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1
  lead:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  title:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.375
  body-small:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.375
  meta:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  control:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
  label:
    fontFamily: "Jost, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
rounded:
  pill: "9999px"
  panel: "24px"
  photo: "16px"
  field: "12px"
spacing:
  gutter: "16px"
  gutter-wide: "24px"
  grid-gap: "14px"
  grid-gap-narrow: "8px"
components:
  button-primary:
    backgroundColor: "{colors.flame-deep}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.flame-ink}"
  button-secondary:
    textColor: "{colors.ficus}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.ficus-tint}"
  control:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    height: "32px"
  control-hover:
    backgroundColor: "{colors.well-hover}"
  control-on:
    backgroundColor: "{colors.ficus-tint}"
    textColor: "{colors.ficus}"
  chip:
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "24px"
  input:
    backgroundColor: "#FAFAF9"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
  artist-photo:
    rounded: "{rounded.photo}"
---

# Design System: Flame Wise Tattoo Collective

## Overview

**Creative North Star: "The Clean Gallery"**

The site is a bright, quiet gallery of the artists and their work: white space, tall editorial headings, photos with soft
corners, and controls that stay out of the way until they are needed. The brief (user, 2026-12-17) is modern, expensive,
clean and premium. That comes from restraint: one display face, one text face, two accents with one job each, and the
same rounded shape on every control. The studio's promise of safety and cleanliness is a visual one too, so nothing looks cluttered, cheap or
loud.

The site exists to turn a visitor into a client, so its colours rank what you can do (user 2026-12-17). The logo's orange
is the booking step: Get a quote, Submit, calling or emailing the studio. A ficus-leaf green is every less urgent action:
reading on, following a link, filtering by style, a picked filter. What can't be pressed is ink on
white, headings included. The artists' photos, most on a warm orange backdrop, bring the rest of the colour. Controls float over the page on frosted glass, after music.ar-va.com, and the
glass's rim picks up the colour of whatever scrolls under it.

The old look (2026-12-17) is the anti-reference: a coral gradient button with a glow next to square grey buttons,
Montserrat capitals, and several unrelated oranges.

**Key Characteristics:**
- Fifty Fifty headings at display sizes, Jost for everything else.
- Two accents ranked by urgency: orange books, ficus green explores; nothing else is coloured.
- Every control is a round-ended pill; photos and panels have soft corners.
- Frosted glass for whatever floats: the scrolled header, the toolbar, menus.
- One solid button per view.

## Colors

Charcoal ink on white. Orange and green are both actions, ranked by urgency; neither is a large background, and neither
colours text that can't be pressed.

### Primary
- **Flame** (#DF620C): the logo orange. The mark, icons, large text and thin fills only: on white it is 3.6:1, too faint
  for small text.
- **Flame Deep** (#B9510A): the solid button, the booking form's links and required marks, the focus ring (4.95:1 on
  white).
- **Flame Ink** (#9A4309): the solid button on hover, and words on the pale orange tint (5.8:1 on it).
- **Flame Tint** (#FCEEE4), hovered **#F9E2D2**: the thank-you message after a booking request.

### Secondary
- **Ficus** (#39553F, oklch 0.42 0.05 150): a deep ficus-leaf green (user 2026-12-17, picked over an olive #6B6A49 that
  sat too close to the orange for colour-blind visitors). The outline button, links in text, "+N more", the filter count (white on Ficus), hovered styles and handles. 8.25:1 on white.
- **Ficus Tint** (#DEF1E1), hovered **#CEE8D2**: the background of a control that is on or open (a picked style, the
  grid or list view, an open menu), with Ficus words (7:1 and 6.3:1).

### Neutral
- **Ink** (#292525): the logo charcoal. Headings, names, primary text.
- **Ink Soft** (#44403C): words on grey controls.
- **Ink Muted** (#57534E): long paragraphs.
- **Ink Faint** (#78716C): meta text (breadcrumbs, artists' styles, form hints).
- **Well** (rgb(41 37 37 / 0.06), hovered 0.1): the grey of a control you can press or type in.

### Named Rules
**The Three Oranges Rule.** Flame for shapes, Flame Deep for small words and the button, Flame Ink for hover and for words
on the tint. Never set small text in Flame, and never add a fourth orange.

**The Two Actions Rule.** Orange is booking, the step that makes a visitor a client; Ficus is every other action. If
an element can't be pressed it gets neither, however important it is: headings, facts, answers stay ink.

**The One Solid Button Rule.** Each view has at most one solid Flame Deep button, the booking step. A less urgent action
is the Ficus outline; everything else is a grey pill.

## Typography

**Display Font:** Fifty Fifty (serif fallback), self-hosted from `public/fonts`. A tall, high-contrast condensed serif
that carries the editorial, premium voice. Regular weight only, sentence case, never bold or all caps.

**Body Font:** Jost (ui-sans-serif, system-ui fallback), downloaded at build time by Astro's fonts setting and served
from the site. A clean geometric sans with a Bauhaus calm that balances Fifty Fifty's height. Its lowercase letters are
short, so it runs a size larger than a typical sans: nothing below 12px, and hints and meta text at 13px.

### Hierarchy
- **Display** (400, 56px on phones, 64px on tablets, 84px on laptops, line-height 1.02): page titles.
- **Headline** (400, 44px on phones, 52px up, line-height 1): section titles (Spotlight, Resident artists, Get a
  quote).
- **Headline compact** (400, 40px on phones, 48px up, line-height 1.02): "Before you book", the thank-you title.
- **Question** (Jost 600, 20px, line-height 1.375): the client's questions in "Before you book" (user 2026-12-17: Fifty
  Fifty was too large for them).
- **Year** (400, 28px): small result titles. **Initial** (88px): the letter shown when an artist
  has no photo.
- **Lead** (400, 20px on phones, 22px up, line-height 1.55): the About intro; the answer's first line (500, in Ink).
- **Body** (400, 16px on phones, 17px up, line-height 1.65, at most 62ch): paragraphs, in Ink Muted.
- **Body small** (15px) for captions, the menu and the solid button; **Meta** (13px) for hints, styles and handles.
- **Title** (600, 15 to 16px): artists' names, panel titles.
- **Control** (500, 14px; 600, 15px on the solid button): words on pills, and the menu (500, 15px).
- **Label** (600, 12px): chips (Owner, Spotlight, Guest, New) and counts.

## Layout

Pages run full width to 2000px with a 16px gutter on phones and 24px from 640px up. The artists' grid is three a row
below 1024px, like an Instagram profile (user 2026-12-17), with 8px gaps, then 6 from 1024px and 8 from 1280px with 14px
gaps; long names and handles end in an ellipsis instead of widening a column. The hero splits from 1024px up: the title,
breadcrumb and the four fact pills on the left, the intro and its outline button on the right. Below 1024px it stacks,
the pills after the intro.

## Elevation & Depth

The page itself is flat. Only floating things have depth, and they get it from frosted glass rather than from a coloured
shadow.

**Shadow Vocabulary:**
- **Glass** (`0 0.5px 0.6px rgb(41 37 37 / 0.06), 0 1.8px 2.3px -0.5px rgb(41 37 37 / 0.07), 0 4.2px 5.3px -1.1px rgb(41 37 37 / 0.09), 0 9.7px 12.1px -1.6px rgb(41 37 37 / 0.1)`):
  the toolbar and menus. Always with the glass fill (white at 0.85, or 0.94 for text-heavy panels),
  a nearly clear 1px border (rgb(41 37 37 / 0.08)) and `backdrop-filter: blur(18px) saturate(2.8)`.
- **Dark glass** (`0 8px 24px -10px rgb(41 37 37 / 0.6)`): the toasts and the artist labels. Ink at 0.85 with a white rim
  at 0.1, white words (about 9.4:1).

### Named Rules
**The Glowing Rim Rule.** The glass's tint is painted inside its 1px border only, so the border shows the blurred,
saturated page behind it. Over the orange photos the rim glows orange. Never replace it with a drawn coloured border or a
coloured shadow.

## Shapes

Round ends on every control (9999px), soft corners on what holds content: 16px on photos, 24px on glass panels, 12px on
form fields and menu items. Nothing is square, and nothing uses a corner between those steps.

## Components

### Buttons
Calm pills, one loud one per view.
- **Solid** (`.btn-primary`): Flame Deep, white 600-weight words, 40px tall (32px small, 48px large), Flame Ink on hover,
  scale 0.97 on press. The booking step only: Get a quote, Submit.
- **Outline** (`.btn-secondary`): a 1.5px Ficus ring and Ficus 600-weight words, same sizes, Ficus Tint on hover, scale
  0.97 on press. A less urgent action: See how we answer them, Select files, Clear filters on an empty result.
- **Control** (`.ctl`): the grey well, Ink Soft 500-weight words, 32px tall, darker well on hover, Ficus Tint with Ficus
  words when on (`aria-pressed` or `aria-expanded`), scale 0.97 on press. Icon-only controls are circles.
- Every pill states its height, word room and icon size (`--h`, `--pad`, `--icon`); its padding is computed so words and
  icons sit the same distance from the round end. Touch screens get 44px tap areas.

### Chips
Short labels as small pills (24px on cards, 20px in the list view): Spotlight (with a star), Owner, Guest and New, in
the toasts' dark glass with white words, over the photos and in the list alike (user 2026-12-17). Labels can't be
pressed, so they carry no accent.

### Artist cards
A portrait photo with 16px corners on a light stone backdrop, its labels top right, and the Instagram handle on the
photo bottom left in the same dark glass (user 2026-12-17; it ends in an ellipsis when long). Under it the name (Title)
and the styles on one line in Ink Faint, separated by dots (user 2026-12-17): as many as fit, then "+N more" in Ficus,
shortened to "+N" where even that doesn't fit beside the first style; it opens every style. A style turns Ficus on
hover. On hover the photo zooms 4% (not when motion is reduced).

### Inputs
Pale stone fields (#FAFAF9) with a stone border and 12px corners, 16px text so phones don't zoom, the border turns Flame
on focus. Labels 14px bold in near-ink (#292524); required marks and links in Flame Deep (the form is the booking step);
hints 13px in Ink Faint. The file drop area is a dashed 16px-corner box with a small outline button, so Submit stays the
form's only solid one. Every field has a visible label tied to it (user 2026-12-18, critique). The country code is the
browser's own select laid invisibly over its flag and code, so keyboards, screen readers and phones' pickers work;
every field, select and the drop area show the site's Flame Deep focus ring (no field turns it off; the orange border
alone was too faint).

### Navigation
The header follows music.ar-va.com: the flame mark alone on the left, the menu centred (Ink Faint; Ink on hover and for
the current page, user 2026-12-17), Get a quote on the right. At the top of the page it is part of the page; once
scrolled it frosts, with a 1.5px glowing rim along its bottom. It stays a full-width bar on every screen, phones
included (user 2026-12-17: not a pill). About us opens a glass dropdown; below 1024px the whole menu opens in a glass
panel, which grows from its button and shrinks back into it (ar-va.com's `grow.ts`; at once from the keyboard or with
reduced motion). Contact us opens a glass menu like About us, with the phone, email and Instagram, their icons in orange
because calling or writing is a way to book (user 2026-12-17: they had been a second bar above the header).

### Studio facts
Under the About title (after the intro on phones), five control pills, one per "Before you book" question and in its
order, each a link to its answer (user 2026-12-18): Hygiene you can see, Designed for your body, Never rushed, the
number of artists and styles (counted from the artist files at build time), 100+ awards. Ink Soft words with a Ficus
line icon, since they can be pressed; the well darkens on hover.

### Question rows ("Before you book")
The section title on the left, sticky beside the answers on laptops; on the right the questions between hairlines, every
answer open: the question (Question), its first line in Ink weight 500, then Body, with links in Ficus. Under the styles
question, every style as a `.ctl` pill with its number of artists; pressing one shows that style's artists.

### Awards
A results sheet by year from `src/data/awards.csv` (user 2026-12-18), laid out like the question rows: the heading and a
one-line count beside the list on laptops, each year a fold under a hairline (Question for the year, its count in Ink
Faint with a chevron), the latest open. A year shows 8 awards, Best of Show and Best of Tour first, then by place, and a
small outline "Show all N". Each award: the place ("1st") in Ink, the category in Ink at 16px, then the artist and the
convention at 15px in Ink Faint. Names of artists on the site are Ficus links to their card; past artists stay plain. No
medal colours: the place is a word.

### Toasts
From music.ar-va.com (`Toast.astro`, unchanged; user 2026-12-17): a short message after something happened, as a dark
glass pill at the bottom centre (Ink at 0.85, white 14px words, 9.4:1) with a round close button. It slides up, stacks
above any other toast, never covers the control that opened it, can be swiped or flicked away, and is read out to
screen readers. It leaves after 4.5 seconds unless it is a refusal (`persist`) or holds a link; its timer waits while
it is hovered or focused. Used for the quote form's file limits instead of the browser's alert. Shown from a script with
`el.dispatchEvent(new CustomEvent('toast:open', { bubbles: true, detail: '<template id>' }))`, or by a click on
something with `data-toast-open="<template id>"`.

### Toolbar (signature)
Filters, the grid/list switch and search in one glass pill that sticks under the header and fades out where the list
ends. The styles panel and search suggestions open from it as dense glass; the styles panel grows from the Filters
button (`grow.ts`). On phones both panels span the whole toolbar; from md the suggestions hang under the field. Search
matches names, Instagram handles and styles. Narrowing the artists while scrolled into them brings the page back to
their top (toolbar in place, then the cards), so a search never leaves the visitor below the list. With no match, the
empty state offers "Show all artists" (secondary) and "Get a quote" (primary, to the form). While a search or filter
is on, the Spotlight/New row hides: its artists are also in the grids below, so each match shows once and the counts
on the style pills agree with the cards.

## Do's and Don'ts

### Do:
- **Do** use Fifty Fifty only for headings, regular weight, sentence case.
- **Do** put the client's own question in the heading itself, with no small label above it.
- **Do** use orange only for the booking step, and Ficus (#39553F) for every other action.
- **Do** use Flame Deep (#B9510A) for any orange text under 24px, and Flame Ink (#9A4309) for words on Flame Tint.
- **Do** build every new button from `.btn-primary`, `.btn-secondary`, `.ctl` or `.chip`, tuned only through `--h`, `--pad` and `--icon`.
- **Do** put anything that floats over content on the glass recipe, and leave its rim clear.
- **Do** keep photo corners at 16px, and the artist grid at three a row with 8px gaps below 1024px, 14px from there.
- **Do** use the flame mark alone in the header, and the full lockup (with the orange "tattoo collective" tagline) where
  the name has room (`public/brand/flame-wise-horizontal-orange.png`).

### Don't:
- **Don't** use gradients, glows or coloured shadows on buttons.
- **Don't** set small text in Flame (#DF620C): it is 3.6:1 on white.
- **Don't** mix square corners or small radii (4 to 8px) with the pills.
- **Don't** bring back Montserrat, all-caps headings, or the old orange (#F06B4C).
- **Don't** put a second solid button in the same view.
- **Don't** colour anything that can't be pressed, headings included, in orange or green.
- **Don't** set Jost below 12px.
