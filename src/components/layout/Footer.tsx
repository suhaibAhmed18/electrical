/**
 * White footer, four columns, green letterspaced column heads and serif links — the
 * reference's closing register. Keep: <footer> landmark, nav with aria-label, a real
 * <address>, hours, tel/mailto links, the fictional credentials, and the attribution line
 * the owner uses when the demo is sent to a lead.
 */
import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { navRoutes } from "@/routes/manifest";
import { summariseHours, telHref } from "@/lib/format";
import { Container } from "@/components/ui/Container";

const SOCIAL = [
  { key: "facebook", label: "Facebook", Icon: Facebook },
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "google", label: "Google Business Profile", Icon: MapPin },
] as const;

export function Footer(): ReactElement {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-line bg-bg text-ink">
      <Container size="xl" className="grid gap-12 py-20 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
        <div>
          <p className="eyebrow">Get in touch</p>
          <address className="font-display mt-8 space-y-4 text-lg not-italic leading-snug text-ink-2">
            <span className="block">{site.address.street}</span>
            <span className="block">{site.address.city}</span>
            <span className="block">{site.address.postcode}</span>
          </address>
          <p className="mt-8">
            <a href={telHref(site.phone.e164)} className="label text-accent hover:underline" data-numeric>
              Tel: {site.phone.display}
            </a>
          </p>
          <p className="mt-3">
            <a href={`mailto:${site.email}`} className="font-display text-lg text-ink-2 hover:text-accent">
              {site.email}
            </a>
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Page links</p>
          <ul className="font-display mt-8 space-y-4 text-lg">
            <li>
              <Link to="/" className="text-ink-2 hover:text-accent">
                Home
              </Link>
            </li>
            {navRoutes().map((r) => (
              <li key={r.path}>
                <Link to={r.path} className="text-ink-2 hover:text-accent">
                  {r.nav?.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Opening hours</p>
          <p className="font-display mt-8 text-lg leading-relaxed text-ink-2">{summariseHours(site.hours)}</p>
          {site.emergency24h && <p className="label mt-6 text-ink">24 hour fault line</p>}
          <ul className="mt-8 flex gap-5">
            {SOCIAL.filter((s) => site.social[s.key]).map(({ key, label, Icon }) => (
              <li key={key}>
                <a href={site.social[key]} target="_blank" rel="noopener noreferrer" aria-label={label} className="hit-target grid size-6 place-items-center text-accent hover:text-accent-hover">
                  <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="flex items-center gap-4">
            <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-pill bg-accent font-display text-xl text-accent-ink">
              VE
            </span>
            <p className="font-display text-2xl leading-tight">
              {site.name.split(" ")[0]}
              <br />
              <span className="label text-[0.8rem] text-ink-3">Electrical</span>
            </p>
          </div>
          <ul className="mt-8 space-y-3 text-sm leading-relaxed text-ink-3">
            {site.credentials.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-line">
        <Container size="xl" className="flex flex-col gap-3 py-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. All rights reserved.
          </p>
          <p className="label text-[0.75rem]">Demonstration site · Website by Arekos</p>
        </Container>
      </div>
    </footer>
  );
}
