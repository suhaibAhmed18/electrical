# Directions — hvac/electrical · Vernier Electrical

Three self-contained specimens. Each renders the same six things — header, hero with the real
headline, one content section, one card, one form field (in its error state), footer strip — plus a
live palette table that computes its own WCAG ratios in-page with the kit's maths
(`_kit/src/lib/contrast.ts`). Google Fonts `<link>` tags are allowed **here only**; the built site
self-hosts via `@fontsource-variable/*`.

Open the HTML directly (`file://`) — the photographs resolve relatively to `public/images/`.

| # | Name | Archetype | Display / body | Palette seed | The device that will not transplant |
| --- | --- | --- | --- | --- | --- |
| 1 | **As-Installed** | `technical-blueprint` | Archivo Variable / JetBrains Mono | Drafting paper `#f4f1ea` · Prussian ink `#0e2238` · Cobalt `#1a56b8` | A BS 7671 one-line circuit diagram that *is* the process section, and dimension lines that measure the hero photograph like a drawing |
| 2 | **The Certificate** | `editorial-serif` | Newsreader Variable / Instrument Sans | Ivory `#f8f5ee` · Ink `#1c1b19` · Stamp green `#1e6b45` | A mock EICR with a rubber "SATISFACTORY" stamp, and the C1/C2/C3/FI observation codes taught as four large numerals |
| 3 | **Switchgear** | `bold-color-block` | Bricolage Grotesque Variable / Manrope | Off-white `#f3f1ec` · Bottle green `#114b3c` · Sand `#ead9b8` | Every service card is a breaker — rating, toggle, name, from-£ — and the toggles flick ON in sequence as you scroll |

## Renderings

`direction-{n}-1440.png` and `direction-{n}-390.png`, full-page, regenerated after every edit by
`.audit/tmp/shoot.mjs` (Playwright from `_tools/node_modules`; it also reports any image that
failed to decode and any console error, so a stale or broken specimen cannot pass unnoticed).

## Why these three and not the family's suggestions

`_research/hvac-family.md` §3 proposes *Voltage Bold* (black + safety yellow), *Smart Home Future*
(near-black + electric teal/violet gradient) and *Trusted Local Sparky* (navy + warm white). All
three were drafted and dropped against the owner's bar:

- **Voltage Bold** — black/hazard-yellow and lightning-bolt energy is the exact clip-art register
  the family research itself warns against, and it fights `industrial-condensed` in the pilot's
  candidate set.
- **Smart Home Future** — gradients and circuit-glow read as a solar or smart-home brand, not a
  Part P contractor; the sibling `solar` site owns the tech-forward lane.
- **Trusted Local Sparky** — "approachable family business" is a good UK instinct but it is
  `soft-rounded-friendly`, which `appliance-repair` is taking, and it caps out at pleasant rather
  than premium.

What survived from that research is the *substance* — safety-first authority, the residential /
commercial split, licence proof above the fold, panel and EV imagery — re-expressed through the
precision vocabulary the brand name already carries. A vernier is a measuring scale; the three
specimens are three answers to "what does an electrician who measures look like": the drawing
(1), the certificate (2), the switchgear itself (3).

## Verdict

See `../judgement.md`. Winner: **Direction 1 — As-Installed**, in the assigned
`technical-blueprint` lane, with the certificate artefact and the C1/C2/C3/FI explainer grafted in
from Direction 2 and the from-£ card rail from Direction 3.
