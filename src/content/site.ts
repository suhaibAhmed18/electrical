/**
 * The ONE place business facts live. Every component, schema builder and the
 * sitemap read from here. A real client replaces these values — nothing else.
 */

export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";

export interface Hours {
  day: Day;
  /** "HH:MM" 24h, or null when closed that day. */
  open: string | null;
  close: string | null;
}

export const site = {
  name: "Vernier Electrical",
  legalName: "Vernier Electrical Ltd",
  tagline: "Specified. Tested. Certified. Electrical work in Bristol you can put a number on.",
  /** Canonical origin without trailing slash. Used for canonical URLs, sitemap, OG. */
  url: "https://vernierelectrical.example",
  locale: "en-GB" as "en-US" | "en-GB" | "en-AE" | "en-AU",
  currency: "GBP" as "USD" | "GBP" | "AED" | "AUD",
  /** Ofcom drama range for Bristol (0117 496 0xxx) — can never reach a real business. */
  phone: { display: "0117 496 0412", e164: "+441174960412" },
  email: "hello@vernierelectrical.example",
  address: {
    street: "Unit 7, Feeder Road Works, St Philips",
    city: "Bristol",
    region: "Bristol",
    postcode: "BS2 0SA",
    country: "GB",
  },
  geo: { lat: 51.4492, lng: -2.5731 },
  hours: [
    { day: "Mon", open: "07:30", close: "17:30" },
    { day: "Tue", open: "07:30", close: "17:30" },
    { day: "Wed", open: "07:30", close: "17:30" },
    { day: "Thu", open: "07:30", close: "17:30" },
    { day: "Fri", open: "07:30", close: "17:00" },
    { day: "Sat", open: "08:00", close: "13:00" },
    { day: "Sun", open: null, close: null },
  ] satisfies Hours[] as Hours[],
  /** True when the trade offers a 24/7 emergency line — drives the sticky call bar. */
  emergency24h: true,
  serviceAreas: [
    "Bristol",
    "Bath",
    "Keynsham",
    "Portishead",
    "Clevedon",
    "Nailsea",
    "Long Ashton",
    "Kingswood",
    "Filton",
    "Bradley Stoke",
    "Thornbury",
    "Yate",
    "Chipping Sodbury",
    "Almondsbury",
  ] as string[],
  social: {
    google: "https://maps.google.com/?q=Vernier+Electrical+Bristol",
    instagram: "https://instagram.com/vernierelectrical",
    facebook: "https://facebook.com/vernierelectrical",
  } as { facebook?: string; instagram?: string; google?: string; linkedin?: string },
  /** Fictional licence / registration lines shown under the logo and in the footer. */
  credentials: [
    "Registered competent-person scheme (Part P) · enrolment no. 00-000000",
    "BS 7671:2018+A3 (18th Edition) qualified electricians",
    "Public liability insured to £5m · workmanship guaranteed 24 months",
    "Every notifiable job certified and notified to Building Control",
  ] as string[],
  /** Year the fictional business started; used for "since" copy and schema. */
  foundingYear: 2011,
};

export type Site = typeof site;
