/**
 * Page content for the marketing pages. Business FACTS live in site.ts; this file holds
 * the words and the photograph each block is built around. Every image here was looked at
 * (see .audit/tmp/sheet-*.png) before it was chosen, and every `alt` describes what is in
 * the frame — not the service it is selling.
 */

export interface Slide {
  image: string;
  alt: string;
  /** Set in Cardo at display size, white, centred on the photograph. */
  headline: string;
  cta: { label: string; to: string };
  /** Focal point so the subject survives the 16:9 to 4:5 crop at 390. */
  position?: string;
}

export const slides: Slide[] = [
  {
    image: "/images/interior-01.webp",
    alt: "Dark blue fitted kitchen lit by a suspended linear pendant over the island",
    headline: "Measured. Tested. Certified.",
    cta: { label: "Why Vernier", to: "/about" },
    position: "50% 55%",
  },
  {
    image: "/images/ev-charger-03.webp",
    alt: "Oak-fronted home EV chargepoint mounted on a brick wall beside a garage door",
    headline: "EV chargepoints, in stock.",
    cta: { label: "Book an installation", to: "/quote" },
    position: "40% 50%",
  },
  {
    image: "/images/lighting-05.webp",
    alt: "Open-plan living room and kitchen lit by a track of directional spots and pendants",
    headline: "Our latest completed project.",
    cta: { label: "See the work", to: "/services" },
    position: "50% 50%",
  },
];

export interface ServiceCard {
  title: string;
  body: string;
  image: string;
  alt: string;
  to: string;
}

/** The two-up headline services, exactly as the reference frames them. */
export const headlineServices: ServiceCard[] = [
  {
    title: "EV Chargepoint Installation",
    body:
      "Vernier Electrical are Part P registered electricians and approved installers of 7.4 kW home chargepoints. Load assessment, dedicated supply, earthing arrangement and commissioning certificate — all in one visit.",
    image: "/images/ev-charger-01.webp",
    alt: "Homeowner lifting the connector from a wall-mounted chargepoint outside a garage",
    to: "/services",
  },
  {
    title: "Rewires & Consumer Units",
    body:
      "From a single circuit to a full BS 7671 rewire. We survey first, quote a fixed price, and hand over an Electrical Installation Certificate with every notifiable job notified to Building Control.",
    image: "/images/consumer-unit-07.webp",
    alt: "Row of labelled MCBs and RCDs on a din rail inside an open distribution board",
    to: "/services",
  },
];

export interface TrustMark {
  /** lucide-react icon name, resolved in the component. */
  icon: "ShieldCheck" | "BadgeCheck" | "Umbrella" | "MapPin" | "Clock";
  lines: [string, string];
}

export const trustMarks: TrustMark[] = [
  { icon: "ShieldCheck", lines: ["24 Month", "Guarantee"] },
  { icon: "BadgeCheck", lines: ["Part P", "Registered"] },
  { icon: "Umbrella", lines: ["Fully", "Insured"] },
  { icon: "MapPin", lines: ["Bristol", "Electricians"] },
  { icon: "Clock", lines: ["24 Hour", "Fault Line"] },
];

export interface Project {
  title: string;
  image: string;
  alt: string;
}

/** The edge-to-edge mosaic. Eight tiles, four across, zero gutter. */
export const projects: Project[] = [
  {
    title: "Consumer unit upgrade — Bishopston",
    image: "/images/consumer-unit-08.webp",
    alt: "Screwdriver resting on a newly wired consumer unit with looms of blue and grey cable behind",
  },
  {
    title: "Full rewire — Totterdown terrace",
    image: "/images/street-03.webp",
    alt: "Row of Victorian terraced houses on a sloping residential street",
  },
  {
    title: "Chargepoint install — Clifton",
    image: "/images/ev-charger-05.webp",
    alt: "Grey wall-mounted EV chargepoint on a stone wall with the cable running down to a car",
  },
  {
    title: "Kitchen lighting design — Redland",
    image: "/images/interior-03.webp",
    alt: "Kitchen with a backlit glass display cabinet and a faceted glass pendant over the counter",
  },
  {
    title: "Landlord EICR — Easton",
    image: "/images/testing-03.webp",
    alt: "Multimeter probes held against terminals during an insulation resistance test",
  },
  {
    title: "Garden office supply — Bedminster",
    image: "/images/socket-05.webp",
    alt: "Hands crimping conductors into a bank of sockets set into a dark painted wall",
  },
  {
    title: "Downlight replacement — Henleaze",
    image: "/images/lighting-03.webp",
    alt: "Living room ceiling with evenly spaced recessed downlights above a pale sofa",
  },
  {
    title: "Fuse board & meter tails — Fishponds",
    image: "/images/fusebox-07.webp",
    alt: "White metered distribution board with a keypad and digital display mounted on a plain wall",
  },
];

export interface Insight {
  title: string;
  excerpt: string;
  image: string;
  alt: string;
}

export const insights: Insight[] = [
  {
    title: "What C1, C2 and C3 mean on your EICR",
    excerpt:
      "Four codes decide whether your report reads satisfactory or unsatisfactory. Here is what each one obliges you to do, and how quickly.",
    image: "/images/testing-01.webp",
    alt: "Gloved hands holding a multimeter against terminals inside a yellow industrial panel",
  },
  {
    title: "Electrical testing for private landlords",
    excerpt:
      "Every rented home in England needs an EICR at least every five years, and a copy for the tenant within 28 days. The short version for landlords.",
    image: "/images/wiring-08.webp",
    alt: "Electrician kneeling at an open distribution board with a multimeter on the shelf beside him",
  },
  {
    title: "Does your consumer unit need replacing?",
    excerpt:
      "Rewireable fuses, no RCD protection, a plastic enclosure under the stairs — the four signs that make an upgrade worth quoting for.",
    image: "/images/consumer-unit-01.webp",
    alt: "Yellow-handled side cutters trimming a blue conductor against a pale background",
  },
];

export interface Testimonial {
  title: string;
  quote: string;
  author: string;
  place: string;
}

export const testimonials: Testimonial[] = [
  {
    title: "Found a fault three others missed",
    quote:
      "Half the ground floor kept tripping and two firms told us it was a full rewire. Vernier spent an afternoon splitting circuits, found a nail through a cable under the floor, and repaired it. Certificate issued the same week.",
    author: "Rebecca",
    place: "Totterdown, Bristol",
  },
  {
    title: "Consumer unit replaced, no fuss",
    quote:
      "Quoted a fixed price after a proper survey, arrived when they said, and left the cupboard tidier than they found it. Every circuit labelled and photographed for the certificate.",
    author: "Daniel",
    place: "Henleaze, Bristol",
  },
  {
    title: "Straightforward chargepoint install",
    quote:
      "They checked the main fuse rating before quoting rather than after, which is apparently unusual. Install took a morning and the paperwork came through that evening.",
    author: "Mr Osei",
    place: "Clifton, Bristol",
  },
  {
    title: "First class on an emergency",
    quote:
      "Lost power to the whole flat on a Sunday night. Someone answered, talked me through isolating it, and was there before nine the next morning. Polite, quick, and tidied up afterwards.",
    author: "Mrs Hallam",
    place: "Bedminster, Bristol",
  },
];

/** The long-form services list on /services. */
export interface Service {
  title: string;
  body: string;
  points: string[];
}

export const services: Service[] = [
  {
    title: "Rewires & new circuits",
    body:
      "Full and partial rewires to BS 7671, planned around the way you actually use the house. We survey, quote a fixed price, and stage the work so you are never without power overnight.",
    points: [
      "Fixed-price survey and quotation",
      "Electrical Installation Certificate on completion",
      "Notified to Building Control where required",
    ],
  },
  {
    title: "Consumer units & fuse boards",
    body:
      "Replacing a rewireable board, or a unit with no RCD protection, is usually a one-day job. Every final circuit is tested, labelled and recorded on the certificate.",
    points: [
      "Metal enclosure, RCBO protection per circuit",
      "Main earthing and bonding checked and upgraded",
      "Circuit schedule photographed and labelled",
    ],
  },
  {
    title: "EV chargepoint installation",
    body:
      "7.4 kW single-phase chargepoints with load assessment, dedicated supply and commissioning. We confirm your main fuse rating before quoting, not after.",
    points: [
      "Load assessment before the quote",
      "Dedicated RCD-protected supply",
      "Commissioning certificate and app setup",
    ],
  },
  {
    title: "EICRs & landlord certificates",
    body:
      "Periodic inspection and testing for homeowners, landlords and letting agents, reported in plain English alongside the coded observations.",
    points: [
      "Observations explained, not just coded",
      "Remedial quote alongside the report",
      "Copies issued within two working days",
    ],
  },
  {
    title: "Lighting design & installation",
    body:
      "Layered lighting for kitchens, extensions and gardens — circuits planned for scenes and switching, not just for coverage.",
    points: [
      "Scene and zone planning before first fix",
      "Dimming compatibility checked per fitting",
      "Garden and external lighting to IP rating",
    ],
  },
  {
    title: "Fault finding & 24 hour callout",
    body:
      "Tripping RCDs, dead circuits, burning smells. We isolate, diagnose and make safe first, then quote the repair.",
    points: ["24 hour fault line", "Made safe before anything is quoted", "Diagnostic findings written up"],
  },
];
