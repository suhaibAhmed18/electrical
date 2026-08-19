# Judgement — hvac/electrical · Vernier Electrical

> **SUPERSEDED 2026-08-19.** The owner supplied a reference site
> (<https://www.greenelectricaluk.co.uk/>) and asked for that design directly. The built site
> follows `design.md` · direction **"Green Field"** (`photographic-editorial`), not the winner
> chosen below. This file is kept because the scoring of the three specimens is still the record
> of what was considered, and because the grafts table explains what was carried across.
> `technical-blueprint` was NOT spent on this site — release it back to the pool.

Assigned archetype lane: **`technical-blueprint`**. All three specimens were re-rendered at 1440
and 390 after their last edit and looked at before scoring; the palette tables compute their own
contrast ratios in-page and every row now passes.

## Scores

1–5, higher is better, **except the two columns marked (risk), where 1 is best**. A direction may
lose on risk and still win.

| Criterion | 1 · As-Installed | 2 · The Certificate | 3 · Switchgear |
| --- | :---: | :---: | :---: |
| Distinctiveness | **5** | 4 | 3 |
| Conversion clarity | **5** | 4 | **5** |
| Trust | 5 | **5** | 3 |
| Photography fit | 4 | 2 | **5** |
| Motion opportunity | **5** | 2 | 4 |
| a11y risk *(1 best)* | 2 | **1** | 3 |
| Build risk *(1 best)* | 3 | **2** | **2** |
| **Merit total** (first five) | **24** | 17 | 20 |
| **Risk total** (last two, lower better) | 5 | **3** | 5 |

### Direction 1 — As-Installed · `technical-blueprint`

- **Distinctiveness 5.** The page is the as-installed drawing of the job: 24 px minor / 120 px major
  drafting grid as the page ground, a Prussian-ink blueprint band for the schedule of works, a real
  BS 7671 one-line diagram carrying the process section, and dimension lines with tick serifs
  measuring the hero photograph. Nothing here survives being pasted onto a plumber or a roofer —
  the symbols, the C1/C2/C3 vocabulary and the "supply → survey → install → dead and live test →
  certificate" loop are electrical or they are nonsense.
- **Conversion clarity 5.** Phone number in the header at every width, two hero CTAs plus a bare
  `tel:` third route, a from-£ figure on all four schedule cards, and a two-of-three stepped quote
  form that asks for a postcode before anything else.
- **Trust 5.** The four trust facts (Part P competent-person scheme, £5m public liability, Bristol
  since 2011, 24-hour fault line) sit in a bordered four-cell title block directly under the CTAs —
  drawing-office furniture, not badges. Certificate language runs the whole page.
- **Photography fit 4.** The grid ground and dimension-line frame flatter plain, well-lit detail
  shots with air around the subject — which is exactly what the curated set is. One point off
  because a busy photograph placed directly on the grid competes with it; photographs need a solid
  paper plate or a full-bleed panel behind them, which the contract now mandates.
- **Motion opportunity 5.** The schematic draws itself in on `stroke-dashoffset`, the lamp glyph
  fills when the circuit closes, dimension lines extend from their centre, and the schedule cards
  raise a hairline on hover. Every one of them is a stroke or an opacity change, so
  `prefers-reduced-motion` collapses the lot to the finished state with nothing lost but delight.
- **a11y risk 2.** Two things to watch, both already handled in the contract: body copy never sits
  directly on the grid without a plate, and `--dark-cyan` is reserved for the dark field only.
  Everything else is high-contrast ink on paper.
- **Build risk 3.** The highest of the three. The schematic and the dimension lines are bespoke
  inline SVG with a reduced-motion path, and the grid must be a cheap CSS background pair rather
  than an asset. Accepted deliberately: it is the whole reason the direction is distinctive.

### Direction 2 — The Certificate · `editorial-serif`

The most *beautiful* of the three and the best single trust device found anywhere in the research:
a mock Electrical Installation Condition Report with a green rubber "SATISFACTORY" stamp, observation
rows in real BS 7671 language, and a supervisor's signature. It shows the buyer the deliverable
instead of promising it. It loses for two hard reasons and one soft one.

- **Photography fit 2** is the hard one. The specimen contains no photography at all, by design —
  it is a paper-and-type world. We have 32 curated photographs of consumer units, first-fix back
  boxes, EV chargepoints and Bristol terraces, and this direction has nowhere to put them without
  breaking its own premise. **Motion opportunity 2** is the same problem from another angle: the
  direction's virtue is stillness.
- The soft reason: `editorial-serif` is one of the four archetypes the hvac pilot is actively
  choosing between. Spending it here for a direction that scores 17 on merit against 24 would be a
  poor use of a lane that can only be used twice across twenty sites.
- Lowest risk of the three (a11y 1, build 2) — plain type on plain grounds, nothing bespoke.

### Direction 3 — Switchgear · `bold-color-block`

Hard-edged blocks of bottle green, sand and charcoal at zero radius, with the genuinely good idea
that every service card is a breaker — rating, toggle, name, from-£ — and the toggles flick ON in
sequence as you scroll. **Conversion clarity 5** (a price on every card, phone block in the header,
the shortest form of the three) and **photography fit 5** (full-bleed blocks want photographs and
our set delivers).

It loses on **trust 3** — a stats bar is not proof, and there is no certificate or registration
artefact anywhere — and on **distinctiveness 3**: colour-block is the most-reached-for premium
archetype of the moment, it is also in the pilot's candidate set, and a breaker row is a weaker
trade signature than a circuit diagram because it is a *picture of* the trade rather than the
trade's own notation. Its **a11y risk 3** is measured, not theoretical: the sand ground produced a
real failure (`ink-3` on sand at 4.49:1) that had to be corrected to `#585e5a` before the specimen
could pass, and the sand / green / charcoal set has the least headroom of the three palettes.

Two other defects found while verifying and fixed: the hero and project photographs pointed at
`consumer-unit-02.webp` and `ev-charger-02.webp`, which no longer exist, and the original hero
photograph showed a technician in a shirt branded **ELITE POWER GROUP** — a real third-party mark
that could never ship. That photograph and five siblings from the same shoot were deleted in
curation.

## Winner

**Direction 1 — As-Installed**, in the assigned `technical-blueprint` lane. No deviation.

In two sentences: it is the only one of the three whose signature device is the trade's own
notation rather than a picture of the trade, which is what makes it impossible to mistake for a
template or to paste onto another niche. It also wins conversion outright while carrying the
strongest motion story, and it pays for that with the highest build risk — a cost worth taking once,
in the section that carries the brand.

## Grafts from the losers

| From | Graft | How it changes to fit |
| --- | --- | --- |
| D2 | **The certificate artefact.** A mock EICR / EIC card as a real component on Home and on the EICR service page. | Redrawn in Archivo + JetBrains Mono on paper stock with a cobalt rule instead of Newsreader on ivory; the "SATISFACTORY" stamp keeps its rotation and its green (`--color-ok`) because a stamp is the one place a second colour earns its keep. |
| D2 | **The four observation codes** (C1 · C2 · C3 · FI) taught as large numerals with a one-line consequence and a one-line promise each. | Becomes the FAQ-adjacent education band; numerals set in Archivo at display weight, the code itself in mono as a drawing reference. Best trust-education device in the research and it costs nothing. |
| D2 | **The job-stamped review** — pull-quote with job number, certificate issued and month set beneath it. | Keeps the stamping, loses the italic serif; the job reference becomes a mono drawing number consistent with the sheet numbering. |
| D3 | **The from-£ bottom rail** on service cards, with a `SPEC →` affordance opposite the price. | Already present in D1's schedule cards; D3's version is tighter, so adopt its rail proportions and its price/affordance split. |
| D3 | **The hero stats footer** (2011 · £5m · 4.9★ · 24 h) as a rule-separated row closing the hero. | Merged with D1's title block: four cells, drawing-office borders, mono labels. |
| D3 | **The breaker ON state marker.** | Reinterpreted, not copied — a coloured block becomes a small terminal dot and annotation tick in the card corner, so it reads as drawing notation rather than a picture of a switch. |

## Not grafted, deliberately

D3's zero-radius, full-bleed colour blocks (they would flatten the paper/blueprint contrast that
carries D1) and D2's serif display face (the whole point of Archivo's `wdth` axis is that headlines
and drawing annotations come from one family).

## Ledger line

Same columns as `_research/direction-ledger.md`. **Not appended by this agent** — the orchestrator
appends it, because sibling agents run in parallel.

| family | slug | brand | direction name | archetype | display / body | palette seed | signature device |
| --- | --- | --- | --- | --- | --- | --- | --- |
| hvac | electrical | Vernier Electrical | As-Installed | technical-blueprint | Archivo Variable / JetBrains Mono | Drafting paper #f4f1ea · Prussian ink #0e2238 · Cobalt #1a56b8 | 24/120 px drafting grid as page ground, with a BS 7671 one-line circuit diagram carrying the process section and dimension lines measuring the hero photograph |
