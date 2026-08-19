# Design contract — hvac/electrical · Vernier Electrical

**Direction: "Green Field".** Superseding the `technical-blueprint` winner recorded in
`judgement.md` — see [Why this replaced Direction 1](#why-this-replaced-direction-1).

The owner supplied a reference site, <https://www.greenelectricaluk.co.uk/>, and asked for that
design. This file is the transcription of its design language onto our brand, our photographs and
our copy. `src/styles/index.css` and `src/styles/tokens.ts` are a transcription of *this* file;
nothing below is decorative description.

What was taken: the layout devices, the type pairing, the colour roles, the motion register.
What was **not** taken: Green Electrical's name, logo, monogram, photographs, NICEIC marks,
copy, or any of their third-party brand references. Those are theirs.

---

## Tokens

| Token | Hex | Role | Contrast |
| --- | --- | --- | --- |
| `bg` / `surface` | `#ffffff` | the page ground | — |
| `surface-2` | `#e8eef2` | the pale blue-grey band that separates the acts | — |
| `surface-3` | `#f4f7f9` | card wash, the paper form's plate | — |
| `ink` | `#0a0a0a` | headings, primary copy | 19.80 on bg |
| `ink-2` | `#3b4952` | secondary copy, list items | 9.29 on bg |
| `ink-3` | `#5c6870` | body copy in editorial blocks | 5.72 on bg |
| `line` | `#dfe6ea` | decorative hairline — never bounds a control | 1.2 (decorative) |
| `line-strong` | `#767e87` | input borders | 4.11 on bg |
| `accent` | `#0f7a45` | the ONE signal: eyebrows, buttons, icons, the contact field | 5.40 on bg |
| `accent-hover` | `#0b5e35` | button hover | 7.0 on bg |
| `accent-ink` | `#ffffff` | text on green | 5.40 on accent |
| `accent-soft` | `#e6f2ec` | selection, hover wash | — |
| `dark` | `#0a0a0a` | header bar, hero scrim, tile overlay | — |
| `dark-ink` | `#ffffff` | text on the near-black field and on the green field | 19.80 / 5.40 |
| `dark-ink-2` | `#c9d1d6` | secondary text on the near-black field **only** | 13.0 on dark |

Two deliberate departures from the reference, both a11y corrections that the reference itself
fails: its green (`#2fac66`) gives 2.91:1 under white text, and its body grey (`#767e87`) gives
4.11:1 on white. Ours are the same colours pushed until they pass AA.

`dark-ink-2` is forbidden on the green field — it lands at 3.48:1 there. Section leads on
`tone="accent"` use `dark-ink`.

## Type

| Role | Face | Setting |
| --- | --- | --- |
| Display / all headings | **Cardo** 400 | never bold, never tracked; `text-wrap: balance` |
| Body, labels, controls | **DM Sans Variable** | line-height **1.85** — the airy leading is the single biggest tell of the reference |
| Eyebrow | DM Sans 700 | 14px, uppercase, `0.18em`, green, centred above every band |
| Label / nav / button | DM Sans 500 | 13px, uppercase, `0.14em` |

Fluid scale: display `clamp(2.75rem … 5.5rem)` (88px at 1440), h1 `… 4rem`, h2 `… 3rem`,
h3 `… 2.125rem`, lead `… 1.25rem`.

Cardo has no variable axis, so `main.tsx` ships 400 and 700 only; 400 latin is preloaded from
`index.html` because the hero h1 is the LCP element.

## Shape and rhythm

- **Radius 0 everywhere.** The only rounding in the system is `rounded-pill`, and it exists for
  the slider dots and the logo disc.
- Bands alternate ground: white → white(bleed photography) → `surface-2` → white → near-black
  photography → `surface-2` → white → `accent`. Never two `surface-2` bands in a row.
- Section rhythm `py-20 sm:py-28` (md) / `py-24 sm:py-36` (lg); vary it, never repeat one value
  down the whole page.
- Container `max-w-[92rem]` for chrome, `max-w-7xl` for content, `bleed` for full-width imagery.

## Layout devices

1. **Fixed bar over the photograph** — transparent at scroll-top, solid `dark` past 24px. Logo
   disc + wordmark left, letterspaced nav, phone number hard right.
2. **Hero carousel** — `100svh`, three frames crossfading on 6.5s, dark scrim, ONE `h1` in Cardo
   at display size, one hairline `onDark` button, dots bottom-centre.
3. **Centred band header** — green eyebrow, Cardo h2, optional lead. Every band opens this way.
4. **Two-up service pair** — photographs edge to edge with zero gutter, centred serif title and
   grey body beneath, solid green button.
5. **Welcome band** — `surface-2`, portrait photograph left, two paragraphs right, green button.
6. **Trust strip** — five green line icons over two-line serif labels, white ground, hairline base.
7. **Project mosaic** — eight square photographs, four across, zero gutter, `tile-scrim` and a
   centred white serif caption; 6% scale on hover.
8. **Insight cards** — white cards on `surface-2`, photograph top, serif title, grey excerpt,
   small green button.
9. **Testimonial stepper** — one review at a time, hairline arrows, no autoplay.
10. **The green field** — the page's only saturated band and its last word: white hairline
    rectangles with the label *inside* the box, hairline submit.
11. **Footer** — white, four columns, green letterspaced column heads, serif links.

## Motion signature

Fade-up on entrance (`Reveal`, 600ms, `cubic-bezier(0.16, 1, 0.3, 1)`, 60–80ms stagger), a
1200ms crossfade between hero frames, a 700ms re-keyed fade for the hero copy, a 300ms colour
transition on the bar, 700ms scale on mosaic tiles. Nothing translates more than 18px.

`Reveal` fades on `filter: opacity()` rather than the `opacity` property — see the note in
`src/components/system/Reveal.tsx`. Everything collapses to an instant swap under
`prefers-reduced-motion`.

## Imagery grade

Interiors lit by the fittings themselves (the hero), plain well-lit detail shots of boards,
chargepoints and first fix, and Bristol street stock for the rewire tiles. Every photograph is
looked at in `.audit/tmp/sheet-*.png` before it is used, and no frame carrying a third-party
brand mark ships. `alt` describes the frame, not the service.

## Why this replaced Direction 1

`judgement.md` picked "As-Installed" (`technical-blueprint`) and that judgement stands on its own
terms — it is still the more distinctive page. The owner then supplied this reference and asked
for it directly, which is a client decision, not a design argument, so the lane changes with it.
The ledger line for this site should read `photographic-editorial`, not `technical-blueprint`,
and `technical-blueprint` is released back to the pool.

What survived the swap: the brand (Vernier Electrical, Bristol, since 2011), the certificate-and-
survey substance of the copy, the curated photograph set, and the four trust facts — now the
five-cell trust strip.
