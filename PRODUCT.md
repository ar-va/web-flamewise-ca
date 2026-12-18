# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People in or near Toronto who are planning a tattoo, many of them getting their first one. They are choosing a
studio and an artist, often after finding the studio or an artist on Instagram or Google. Their job: decide they
can trust the studio, find an artist whose style fits their idea, and send a quote request.

## Product Purpose

The website of Flame Wise Tattoo Collective, a tattoo studio in Toronto. It replaces the WordPress site at
flamewise.ca when the new site is ready to launch. It exists to turn someone planning a tattoo into a quote
request the studio can act on: the quote request is the main thing every page leads to.

Success: more people planning a tattoo send a complete quote request (idea, style, colour, size, placement,
timeframe), so the studio can recommend the right artist.

## Positioning

Four things together, all confirmed by the studio (2026-12-17):

- **Safety and cleanliness.** The artists are trained in bloodborne pathogens, and some staff are First Aid
  certified. The chairs are white on purpose (black is the industry standard and hides dirt; white shows every mark,
  like a chef's whites). Needles and other sharps are single-use; reusable equipment is disinfected with CaviCide (a
  surface disinfectant: say "disinfected", never "sterilized"). When public health inspectors visit, the studio goes
  through the specifics of tattooing with them, including what to look for in other studios, because the owner
  thinks Canada's rules for tattooing leave too much out.
- **Many artists, many styles.** A collective of 36 artists (33 resident, 3 guest on 2026-12-17) across 19 styles
  (counted from the artist files; the page counts them on every build). Some styles are hard to find anywhere else
  in Canada (owner; which ones not named yet). After a quote request, the studio recommends the artists who suit
  the idea.
- **Award-winning work.** More than 100 tattoo awards. The studio advises tattoo conventions on improving the
  industry (conventions are not named, by the owner's choice) and pushes other studios to raise their standards.
- **Designed for each person, never rushed.** Artists are artists first and take the time to shape each design to
  the body and anatomy of the place it goes. The studio keeps adjusting until the client feels heard, and waits if
  the client needs time to decide, even if that delays the appointment.
- **A welcoming experience,** easy for first-timers: free consultations, refreshments and snacks at the studio,
  care from planning to healing.

## Operating Context

- **Studio:** 219 Dufferin St, Unit 206B, Toronto, ON M6K 1Y9 (Dufferin Liberty Centre), open every day
  11am to 7pm. Paid parking around the building, 1 hour free street parking on Temple Ave and Tyndall Ave
  (8am to 6pm), 10 minutes' walk from Exhibition GO, TTC stops all around.
- **Contact:** tattoo@flamewise.ca, 647-424-2321, Instagram @flamewiseink. Each artist also has an Instagram.
- **Booking path:** quote request on the site → email to tattoo@flamewise.ca (Reply goes to the client) →
  the studio recommends an artist → deposit → appointment. Walk-ins depend on availability: call to check.
- **Reviews** live on the studio's Google Business Profile, which still carries the old name "Flame Wise Ink".

## Capabilities and Constraints

- **Services offered (confirmed 2026-12-17):** free consultations, custom designs, cover-ups. The professional
  photoshoot "included in every session" on the old site is **no longer offered**: do not mention it.
- **Quote form:** name, email, phone, style, colour (colour, black and grey, partial, outline), size (scaled
  from very small up to 2 inches to more than 8 inches), placement, idea, timeframe (from walk-in today to
  within a month) and reference pictures.
- **Artists** are Markdown files in `src/content/artists/`: name, photo, styles, Instagram, resident or guest,
  join date (shows "New" for 90 days), spotlight with an end date, and a pin order or shuffle.
- **Pages to carry over from WordPress, now or later (confirmed):** Shop (store with a cart), Blog, Aftercare
  guides (24 hours, 5 days), Careers (artists who want to join as residents or guests). The navigation also
  links Contact, Portfolio, About, Reviews and FAQ. The old FAQ links a Deposit Policy page and a Problematic
  Areas page.
- **From the old FAQ (www.flamewise.ca/faq, read 2026-12-17; not re-confirmed):**
  - Studio minimum $150 + HST. Final price depends on size, placement and colour, priced hourly or per piece.
    Large projects get an exact quote after a free consultation.
  - Deposit $113 ($100 + HST) or $226 ($200 + HST), deducted from the total. Non-refundable, except
    emergencies at the studio's or artist's discretion.
  - Ages 16 to 18 with a parent or guardian, who signs a waiver; both IDs are photographed. No children under
    16 at appointments; companions kept to a few.
  - No outside shoes (bring slippers, or shoe covers are offered). Numbing cream is not recommended. Finger,
    foot and similar areas can be tattooed but healing is not guaranteed. Artists have flash designs.
- **Undecided:** which pages ship at launch; how the Shop works on the new site; how Google reviews appear on
  the site.

## Brand Commitments

- **Name:** Flame Wise Tattoo Collective, or "Flame Wise" in short. "Flame Wise Ink" is no longer a brand
  (2026-12-17) and never appears in new copy.
- **Email** tattoo@flamewise.ca (not @flamewiseink.ca). **Phone** 647-424-2321. **Instagram** @flamewiseink
  (unchanged).
- **Claims:** only what is true today. No invented numbers, urgency or badges.
- **Words (2026-12-18):** the booking action is "Get a quote" everywhere (header, form heading, empty state);
  what the visitor sends is a "quote request" (the button says "Send quote request"). The studio replies within
  48 hours (owner, 2026-12-18); quotes and consultations are free. Artists are "resident artists" and "guest
  artists". Labels and options in sentence case. The form's optional code field is for a promo or gift card code.

## Evidence on Hand

- **Confirmed claims (2026-12-17):** 100+ tattoo awards; 5,000 tattoos done (the old site's "5000 Ideas
  Tattooed"); partner of Tattoodo.
- **Declined claims (2026-12-17):** "sterilizes better than most medical clinics" (no proof on hand; an
  inspection report or written protocol could support a comparison); "countless shows" and "the best of the best"
  (use "100+ awards").
- **Do not use:** the "GEM of Toronto" nomination (not confirmed), the included photoshoot (no longer
  offered), and any satisfaction rate (no figure on hand).
- **History:** started in Mississauga in 2019, moved to Toronto on November 29, 2021, through the 2020 and
  2021 lockdowns.
- **Artists:** 36 profiles with photos in `src/content/artists/` and `public/artists/` (one, Inkcognito, has
  no photo yet).
- **Reviews:** real Google reviews exist (shown on the old site through Trustindex); none are in this repo yet.
  Quote them only from the source, never paraphrased into new testimonials.
- **Not in the repo yet:** portfolio images of tattoos, blog articles, aftercare guides, shop products.

## Product Principles

1. **Lead to the quote request.** Every page helps the visitor take the next step: a quote request, or a call
   for a walk-in.
2. **Earn trust before asking.** Safety, cleanliness, prices, deposits and what happens at the appointment are
   stated plainly, for someone who has never been tattooed.
3. **The artists are the product.** Make it easy to find an artist by style and see their work.
4. **Only true claims.** Numbers, awards and partnerships only when the studio has confirmed them.
5. **Welcoming, never intimidating.** A first-timer should feel looked after, from planning to healing.

## Accessibility & Inclusion

Working standard: WCAG 2.1 AA (used for the artists page on 2026-12-17; not set by the studio). Small text
meets 4.5:1 contrast, every control works from the keyboard, and motion respects reduced-motion settings.
