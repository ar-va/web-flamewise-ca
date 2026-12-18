---
name: Flame Wise Tattoo Collective
description: A clean, premium studio site where the artists and their work lead and one flame of orange guides the eye.
colors:
  flame: "#DF620C"
  flame-deep: "#B9510A"
  flame-ink: "#9A4309"
  flame-tint: "#FCEEE4"
  flame-tint-hover: "#F9E2D2"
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
  question:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: 1.02
  question-phone:
    fontFamily: "Fifty Fifty, serif"
    fontSize: "40px"
    fontWeight: 400
    lineHeight: 1.02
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
  header-pill: "32px"
  panel: "24px"
  photo: "16px"
  field: "12px"
spacing:
  gutter: "16px"
  gutter-wide: "24px"
  grid-gap: "14px"
components:
  button-primary:
    backgroundColor: "{colors.flame-deep}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "{rounded.pill}"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.flame-ink}"
  control:
    backgroundColor: "{colors.well}"
    textColor: "{colors.ink-soft}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    height: "32px"
  control-hover:
    backgroundColor: "{colors.well-hover}"
  control-on:
    backgroundColor: "{colors.flame-tint}"
    textColor: "{colors.flame-ink}"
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
clean and premium. That comes from restraint: one display face, one text face, one accent, and the same rounded shape on
every control. The studio's promise of safety and cleanliness is a visual one too, so nothing looks cluttered, cheap or
loud.

The logo's orange is the only colour besides the charcoal ink and the artists' own photos, most of which share a warm orange
backdrop. Orange marks where to act (Get a quote, Submit), where you are (the current page) and what is on (a chosen
style); everything else is ink on white. Controls float over the page on frosted glass, after music.ar-va.com, and the
glass's rim picks up the colour of whatever scrolls under it.

The old look (2026-12-17) is the anti-reference: a coral gradient button with a glow next to square grey buttons,
Montserrat capitals, and several unrelated oranges.

**Key Characteristics:**
- Fifty Fifty headings at display sizes, Jost for everything else.
- One accent, the logo's orange, in three strengths for three jobs.
- Every control is a round-ended pill; photos and panels have soft corners.
- Frosted glass for whatever floats: the scrolled header, the toolbar, menus.
- One solid button per view.

## Colors

Charcoal ink on white, with the logo's orange used sparingly and never as a large background.

### Primary
- **Flame** (#DF620C): the logo orange. The mark, icons, large text and thin fills only: on white it is 3.6:1, too faint
  for small text.
- **Flame Deep** (#B9510A): the solid button, small orange text and links, the current page in the menu, the focus ring
  (4.95:1 on white).
- **Flame Ink** (#9A4309): the solid button on hover, and words on the pale orange tint (5.8:1 on it).
- **Flame Tint** (#FCEEE4), hovered **#F9E2D2**: the background of a control that is on, and of quiet highlighted panels
  (the thank-you message).

### Neutral
- **Ink** (#292525): the logo charcoal. Headings, names, primary text.
- **Ink Soft** (#44403C): words on grey controls.
- **Ink Muted** (#57534E): long paragraphs.
- **Ink Faint** (#78716C): meta text (breadcrumbs, artists' styles, Instagram handles, form hints).
- **Well** (rgb(41 37 37 / 0.06), hovered 0.1): the grey of a control you can press or type in.

### Named Rules
**The Three Oranges Rule.** Flame for shapes, Flame Deep for small words and the button, Flame Ink for hover and for words
on the tint. Never set small text in Flame, and never add a fourth orange.

**The One Solid Button Rule.** Each view has at most one solid Flame Deep button. Everything else is a grey pill.

## Typography

**Display Font:** Fifty Fifty (serif fallback), self-hosted from `public/fonts`. A tall, high-contrast condensed serif
that carries the editorial, premium voice. Regular weight only, sentence case, never bold or all caps.

**Body Font:** Jost (ui-sans-serif, system-ui fallback), downloaded at build time by Astro's fonts setting and served
from the site. A clean geometric sans with a Bauhaus calm that balances Fifty Fifty's height. Its lowercase letters are
short, so it runs a size larger than a typical sans: nothing below 12px, and hints and meta text at 13px.

### Hierarchy
- **Display** (400, 56px on phones, 64px on tablets, 84px on laptops, line-height 1.02): page titles.
- **Headline** (400, 44px on phones, 52px up, line-height 1): section titles (Spotlight, Resident Specialists, Tell us
  your idea).
- **Question** (400, 40px on phones, 48px up, line-height 1.02): the client's questions in "Before you book".
- **Year** (400, 28px): timeline years and small result titles. **Initial** (88px): the letter shown when an artist
  has no photo.
- **Lead** (400, 20px on phones, 22px up, line-height 1.55): the About intro; the answer's first line (500, in Ink).
- **Body** (400, 16px on phones, 17px up, line-height 1.65, at most 62ch): paragraphs, in Ink Muted.
- **Body small** (15px) for captions, the menu and the solid button; **Meta** (13px) for hints, styles and handles.
- **Title** (600, 15 to 16px): artists' names, panel titles.
- **Control** (500, 14px; 600, 15px on the solid button): words on pills, and the menu (500, 15px).
- **Label** (600, 12px): chips (Owner, Spotlight, Guest, New) and counts.

## Layout

Pages run full width to 2000px with a 16px gutter on phones and 24px from 640px up. The artists' grid uses a 14px column
gap and 2 columns on phones up to 8 on wide screens. The hero splits from 1024px up: the title and the studio's numbers
(a 2 × 2 grid of Display numerals over Ink Faint labels, each under a hairline) on the left, the text and its safety
points on the right, both ending at about the same height. Below 1024px it stacks, with the numbers in one row of four
on tablets.
Breakpoints are Tailwind's (640, 768, 1024, 1280px). The header shows the full menu from 1024px; below that the menu
opens in a panel. The contact line above the header shows from 768px; on phones the same details close the menu.

## Elevation & Depth

The page itself is flat. Only floating things have depth, and they get it from frosted glass rather than from a coloured
shadow.

**Shadow Vocabulary:**
- **Glass** (`0 0.5px 0.6px rgb(41 37 37 / 0.06), 0 1.8px 2.3px -0.5px rgb(41 37 37 / 0.07), 0 4.2px 5.3px -1.1px rgb(41 37 37 / 0.09), 0 9.7px 12.1px -1.6px rgb(41 37 37 / 0.1)`):
  the toolbar, menus, the phone header pill. Always with the glass fill (white at 0.85, or 0.94 for text-heavy panels),
  a nearly clear 1px border (rgb(41 37 37 / 0.08)) and `backdrop-filter: blur(18px) saturate(2.8)`.

### Named Rules
**The Glowing Rim Rule.** The glass's tint is painted inside its 1px border only, so the border shows the blurred,
saturated page behind it. Over the orange photos the rim glows orange. Never replace it with a drawn coloured border or a
coloured shadow.

## Shapes

Round ends on every control (9999px), soft corners on what holds content: 16px on photos, 24px on glass panels, 12px on
form fields and menu items. The phone header pill has 32px corners. Nothing is square, and nothing uses a corner between those steps.

## Components

### Buttons
Calm pills, one loud one per view.
- **Solid** (`.btn-primary`): Flame Deep, white 600-weight words, 40px tall (32px small, 48px large), Flame Ink on hover,
  scale 0.97 on press. Get a quote, Submit, Clear filters on an empty result.
- **Control** (`.ctl`): the grey well, Ink Soft 500-weight words, 32px tall, darker well on hover, Flame Tint with Flame
  Ink words when on (`aria-pressed` or `aria-expanded`), scale 0.97 on press. Icon-only controls are circles.
- Every pill states its height, word room and icon size (`--h`, `--pad`, `--icon`); its padding is computed so words and
  icons sit the same distance from the round end. Touch screens get 44px tap areas.

### Chips
Short labels as small pills (24px on cards, 20px in the list view): Owner in Flame Deep with white words on cards and in
Flame Tint with Flame Ink words in the list, Spotlight in Ink with white words and a star, Guest and New in white on cards
and in the well in the list.

### Artist cards
A portrait photo with 16px corners on a light stone backdrop, a chip in its corner, then the name (Title), the styles in
Ink Faint separated by dots with "+N more" in Flame Deep, and the Instagram handle. On hover the photo zooms 4% (not when
motion is reduced).

### Inputs
Pale stone fields (#FAFAF9) with a stone border and 12px corners, 16px text so phones don't zoom, the border turns Flame
on focus. Labels 14px bold in near-ink (#292524); required marks and links in Flame Deep; hints 13px in Ink Faint. The
file drop area is a dashed 16px-corner box with a small solid button.

### Navigation
The header follows music.ar-va.com: the flame mark alone on the left, the menu centred (Ink Muted, Ink on hover, Flame
Deep for the current page), Get a quote on the right. At the top of the page it is part of the page; once scrolled it
frosts, with a 1.5px glowing rim along its bottom. On phones it becomes a glass pill 12px from the top. About us opens a
glass dropdown; below 1024px the whole menu opens in a glass panel.

### At a glance
Under the About intro, three graphics in a row (stacked on phones), each under a hairline: the awards as "100+" inside
a Flame laurel; the artists as one small figure each, residents in Ink and guests in Flame, with a legend; the story
as a timeline with Ink dots and the last one in Flame. Each graphic carries its own words; no bare big numbers.

### Question rows ("Before you book")
Rows between hairlines: the client's question as the heading on the left (Question size), the answer on the right, its
first line in Lead weight 500 Ink, then Body. A row's graphic goes where its row has room: the two chairs (black and
white, drawn as one padded line) under the first question, the styles chart across the full width of its row.

### Styles chart
A meter list: style name, a Flame bar on one scale for all styles (10px, square at the start, 4px rounded end), then
the number, largest first, in two or three columns. Each row is a button that shows only that style's artists.

### Toolbar (signature)
Filters, the grid/list switch and search in one glass pill that sticks under the header and fades out where the list
ends. The styles panel and search suggestions open from it as dense glass.

## Do's and Don'ts

### Do:
- **Do** use Fifty Fifty only for headings, regular weight, sentence case.
- **Do** put the client's own question in the heading itself, with no small label above it.
- **Do** use Flame Deep (#B9510A) for any orange text under 24px, and Flame Ink (#9A4309) for words on Flame Tint.
- **Do** build every new button from `.btn-primary`, `.ctl` or `.chip`, tuned only through `--h`, `--pad` and `--icon`.
- **Do** put anything that floats over content on the glass recipe, and leave its rim clear.
- **Do** keep photo corners at 16px and the grid gap at 14px.
- **Do** use the flame mark alone in the header, and the full lockup (with the orange "tattoo collective" tagline) where
  the name has room (`public/brand/flame-wise-horizontal-orange.png`).

### Don't:
- **Don't** use gradients, glows or coloured shadows on buttons.
- **Don't** set small text in Flame (#DF620C): it is 3.6:1 on white.
- **Don't** mix square corners or small radii (4 to 8px) with the pills.
- **Don't** bring back Montserrat, all-caps headings, or the old orange (#F06B4C).
- **Don't** put a second solid button in the same view.
- **Don't** set Jost below 12px.
