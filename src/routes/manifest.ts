/**
 * The single source of truth for routes.
 *
 * Read by: src/router.tsx (paths), scripts/sitemap.mjs (URLs), the header/footer
 * navigation, and _tools/audit.mjs (which visits every entry). Dynamic pages are
 * listed with CONCRETE params (e.g. `/services/ac-repair`), because a sitemap and
 * an audit both need real URLs. Keep titles <= 60 chars and descriptions <= 155.
 */

export interface RouteMeta {
  path: string;
  /** Page-specific title; the brand suffix is added by <Meta>. */
  title: string;
  description: string;
  changefreq?: "weekly" | "monthly" | "yearly";
  priority?: number;
  /** Excluded from sitemap and gets <meta name="robots" content="noindex">. */
  noindex?: boolean;
  /** Show in the primary navigation, in this order. */
  nav?: { label: string; order: number };
}

export const routes: RouteMeta[] = [
  {
    path: "/",
    title: "Home",
    description:
      "Part P registered electricians in Bristol. Rewires, consumer units, EV chargepoints, EICRs and lighting — surveyed, fixed-price and certified.",
    changefreq: "weekly",
    priority: 1,
  },
  {
    path: "/services",
    title: "Electrical services in Bristol",
    description:
      "Rewires, consumer units, EV chargepoint installation, EICRs, lighting design and 24 hour fault finding across Bristol, Bath and North Somerset.",
    changefreq: "monthly",
    priority: 0.9,
    nav: { label: "Services", order: 1 },
  },
  {
    path: "/about",
    title: "About Vernier Electrical",
    description:
      "A Bristol electrical firm since 2011: BS 7671 qualified, Part P registered, insured to £5m, and certified on every notifiable job.",
    changefreq: "yearly",
    priority: 0.6,
    nav: { label: "About", order: 2 },
  },
  {
    path: "/quote",
    title: "Request a quote",
    description:
      "Tell us about the job and we reply within one business day. Fixed prices after a survey, and a 24 hour fault line for anything urgent.",
    changefreq: "yearly",
    priority: 0.8,
    nav: { label: "Request a quote", order: 3 },
  },
];

/** Routes shown in the primary nav, sorted. */
export const navRoutes = (): RouteMeta[] =>
  routes
    .filter((r): r is RouteMeta & { nav: NonNullable<RouteMeta["nav"]> } => Boolean(r.nav))
    .sort((a, b) => a.nav.order - b.nav.order);

export const routeFor = (path: string): RouteMeta => {
  const found = routes.find((r) => r.path === path);
  if (!found) throw new Error(`route not in manifest: ${path}`);
  return found;
};
