/**
 * The bar sits ON the photograph: transparent at the top of the page, solid near-black the
 * moment you scroll. Its own gradient scrim comes from the hero, so the transparent state
 * is still legible before the first paint of the scroll listener.
 *
 * What must survive any restyle:
 *  - a <header> landmark with a <nav aria-label="Primary">
 *  - the mobile menu is a real disclosure (aria-expanded/aria-controls), closes on Escape
 *    and on route change, and its first item receives focus when opened
 *  - the phone number is a tel: link with a >= 44px hit area
 *  - current page is marked with aria-current="page" (NavLink does this)
 */
import { useEffect, useRef, useState, type ReactElement } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/content/site";
import { navRoutes } from "@/routes/manifest";
import { telHref } from "@/lib/format";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";

function Monogram(): ReactElement {
  return (
    <span
      aria-hidden
      className="grid size-14 shrink-0 place-items-center rounded-pill bg-surface font-display text-[1.35rem] leading-none text-ink lg:size-[4.5rem] lg:text-[1.75rem]"
    >
      VE
    </span>
  );
}

export function Header(): ReactElement {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const firstLink = useRef<HTMLAnchorElement>(null);
  const items = navRoutes();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "on-dark fixed inset-x-0 top-0 z-50 text-dark-ink transition-colors duration-300 ease-out-soft",
        solid ? "bg-dark" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-[92rem] items-center gap-6 px-5 sm:px-8 lg:h-24 lg:px-10">
        <Link to="/" className="flex items-center gap-3" aria-label={`${site.name} — home`}>
          <Monogram />
          <span className="label sr-only text-[0.7rem] leading-[1.5] tracking-[0.22em] lg:not-sr-only">
            Vernier
            <br />
            Electrical
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:ms-10 lg:block xl:ms-16">
          <ul className="flex items-center gap-9">
            {items.map((r) => (
              <li key={r.path}>
                <NavLink
                  to={r.path}
                  className={({ isActive }) =>
                    cn(
                      "label relative inline-flex min-h-11 items-center text-dark-ink/85 transition-colors hover:text-dark-ink",
                      "after:absolute after:inset-x-0 after:bottom-4 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100",
                      isActive && "text-dark-ink after:scale-x-100",
                    )
                  }
                >
                  {r.nav?.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={telHref(site.phone.e164)}
          className="ms-auto inline-flex min-h-11 min-w-11 items-center justify-end gap-3 text-lg tracking-tight text-dark-ink hover:text-accent-soft lg:text-xl"
          data-numeric
        >
          <Phone aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
          <span className="sr-only sm:not-sr-only">{site.phone.display}</span>
        </a>

        <button
          type="button"
          className="-me-2 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden className="size-7" strokeWidth={1.5} /> : <Menu aria-hidden className="size-7" strokeWidth={1.5} />}
        </button>
      </div>

      <div id="mobile-nav" hidden={!open} className="border-t border-dark-line bg-dark lg:hidden">
        <nav aria-label="Primary mobile">
          <ul className="flex flex-col px-5 py-4 sm:px-8">
            {items.map((r, i) => (
              <li key={r.path} className="border-b border-dark-line last:border-0">
                <NavLink
                  ref={i === 0 ? firstLink : undefined}
                  to={r.path}
                  className={({ isActive }) => cn("label flex min-h-14 items-center text-base", isActive ? "text-accent-soft" : "text-dark-ink")}
                >
                  {r.nav?.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-6 flex flex-col gap-3 pb-2">
              <ButtonLink to="/quote" size="md" className="w-full">
                Request a quote
              </ButtonLink>
              <ButtonLink to={telHref(site.phone.e164)} variant="onDark" size="md" className="w-full" leading={<Phone aria-hidden className="size-4" />}>
                {site.phone.display}
              </ButtonLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
