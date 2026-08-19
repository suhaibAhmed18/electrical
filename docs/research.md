# Research — hvac/electrical · Vernier Electrical (Bristol, UK)

Inputs: `_research/hvac-family.md` §3 Electrical + type pairings + anti-patterns; five fresh
fetches (18 Aug 2026); the family conversion notes (phone drives 60–70 % of trade conversions,
sticky call bar +25–40 %, license/registration under the logo, real photos over stock).

## Reference table

| Site | Steal | Avoid |
| --- | --- | --- |
| [gibbselectriccompany.com](https://gibbselectriccompany.com) (San Diego, via family research + fetch) | Dark navy/black restraint, one confident headline ("Built different"), founder named, a single specific commercial testimonial with project detail — the *absence* of pressure tactics reads premium | Hero CTA is "Learn about us" — too soft for a UK lead-gen demo; only one route to phone |
| [csielectric.com](https://colorlib.com/wp/electrician-website-design/) (family research) | Masonry project grid + scroll-triggered reveal; agency-grade white space | Grid without captions — every project needs job type + area for local trust |
| [artisanelectrics.co.uk](https://www.artisanelectrics.co.uk/) (Cambridge, fetch) | "Bespoke electrical design and installation" positioning; registration numbers in the footer; "treating your home with respect" (tidiness, communication) as its own block; office hours stated plainly | Five soft CTAs ("View", "See", "Read", "Learn", "Contact") and no phone in the hero; no prices; no emergency route |
| [livelineelectrical.co.uk](https://livelineelectrical.co.uk/) (Bristol, fetch) | Trust stack that a UK buyer actually checks: competent-person scheme, £5m public liability, 15+ years, same-day EICR certificate, 24/7; named towns (Yate, Thornbury, Bradley Stoke, Filton…) not "the South West"; a sample EICR certificate as proof | Material-icon service triad, generic testimonial cards, mobile number only — reads sole trader, not firm |
| [heatable.co.uk](https://www.heatable.co.uk/) (family research, UK big-ticket benchmark) | Fixed-price tiles + "You answer → You pick → We fit" three-step; stacked trust block | Full instant-quote flow is a heating-boilers device (that site's lane) — we borrow only *from £* price anchors on EICR / consumer unit / EV charger |
| [getjobber.com electrician examples](https://www.getjobber.com/academy/electrical/electrician-websites/) (17 sites, fetch) | Residential/commercial split (D'Angelo); company timeline as credibility (The Electrical Works); "reasons to choose us" as five concrete differentiators (5 Points); phone + quote button on every page (J&D) | Client portals, payment pages, newsletter sign-ups — out of scope and clutter for a demo |
| [digitaltradies.com — best electrician websites UK](https://digitaltradies.com/blog/best-electrician-websites-uk/) (fetch) | The UK checklist: NICEIC/NAPIT-class badge above the fold, dedicated pages per job type (EICR, consumer unit, EV, rewire), tap-to-call at the top of mobile, named towns in hero + footer, job-specific reviews ("Part P certificate issued same day") | County-level "we cover Somerset" vagueness; stock imagery |

Award galleries checked: Awwwards / siteinspire have no electrician entries; nearest craft
benchmarks are the home-and-garden minimal sites (single accent, one display face, white space)
and anuchome.com (numbered service cards, dated project grid) — both already in the family index.

## Trust-signal inventory (what UK buyers look for, in the order they check)

1. Registered competent-person scheme (NICEIC / NAPIT class) — under the logo, not in the footer
2. Part P notification + certificate issued for every notifiable job (EICR, EIC, Minor Works)
3. Public liability insurance value (£2m–£10m; £5m is the credible mid)
4. Years trading / founded year; local address (a unit, not a PO box)
5. Google rating + count; job-specific quotes (EICR, consumer unit, EV)
6. Guarantee on workmanship (12–24 months typical; insurance-backed reads best)
7. EV charger installer authorisation for grant schemes (landlord/flat grants)
8. "Same-day certificate", "tidy — dust sheets, hoover, no mess" — the small promises

## CTA inventory

Observed labels: "Get a Free Quote", "Call 0117…", "Book an EICR", "Request a callback",
"Get a fixed price", "Emergency electrician — call now". Chosen for this site:
- Primary: **Get a fixed quote** (form) · Secondary: **Call 0117 496 0412** (tel:) everywhere
- Emergency: sticky mobile bar "Emergency? Call now — 24/7" (site.emergency24h = true)
- Tertiary per service: "Book an EICR from £149", "Price my consumer unit", "EV charger from £899"

## Niche must-haves

| Device | Ship? | Note |
| --- | --- | --- |
| Sticky mobile call bar | Yes | emergency-driven trade; site.emergency24h true |
| Registration line under logo | Yes | fictional-safe wording, no real number |
| Domestic / Commercial split | Yes | tabs on Home services + separate service pages |
| From-£ price anchors | Yes | EICR, consumer unit, EV charger, rewire "from" figures |
| Financing / plans | No | not normal for UK domestic electrical (grafted idea only: "0 % on rewires over £3k" is optional) |
| Estimator / calculator | Yes, small | **EICR price estimator** (bedrooms + property type → from-£, pure function in src/lib with vitest) |
| Booking | Simulated | quote form is RHF+zod, success shows JSON payload |
| Shop | No | — |
| Service-area pages | Index + SVG map | 12 named towns |
| Reviews with aggregate rating | Yes | job-specific quotes; JSON-LD aggregateRating on Home |
| Projects gallery | Yes | filter by job type; every card carries town + job + certificate issued |
| FAQ (EICR intervals, C1/C2/C3 codes, Part P, DNO notification, EV grant) | Yes | FAQPage JSON-LD |

## Locale decision

UK (`en-GB`, GBP). CRM leads split UK 71 / US 27; the sub-niche row suggests UK; UK electrical
work has richer trust vocabulary (Part P, EICR, BS 7671, competent-person schemes) that makes a
"technical" direction credible rather than decorative.

## Brand · city · collision search

- **Brand:** Vernier Electrical (Vernier Electrical Ltd) — a vernier is the precision scale on
  callipers; the name says measurement, exactness, no guesswork. Wordmark can carry a vernier
  tick-scale as its mark.
- **City:** Bristol, BS2 (St Philips) — serves Bristol, Bath, South Gloucestershire, North Somerset.
- **Collision search:** WebSearch `"Vernier Electrical Ltd" OR "Vernier Electrical Services" UK
  Bristol` and `"Vernier Electrical" electrician` → no electrical contractor of that name in the
  UK; only unrelated Vernier Ltd (Hemel Hempstead), Vernier Metal Products / Springs (Redditch),
  Vernier Science Education (US). Clear.
- Earlier candidates rejected: "Datum Electrical" (collides with The Datum Group Electrical, Essex
  + Datum Point Electrical, Herts), "Setsquare Electrical" (RG Setsquare recruits electricians).
- Phone uses the Ofcom drama range for Bristol (0117 496 0xxx) so it can never ring a real business.

## Positioning (three sentences)

Vernier Electrical is a Bristol electrical contractor for people who want the job specified,
tested and certified — not just "sorted". Every visit ends with a certificate, a tidy house and a
drawing of what changed; consumer units, rewires, EV chargers and EICRs are priced from a published
schedule. Registered competent-person scheme, £5m insured, 24-hour fault line, since 2011.
