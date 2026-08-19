/**
 * The home page's bands, in the order they appear. Each one is a single layout device from
 * the contract (docs/design.md) and owns no business facts of its own — words and
 * photographs come from src/content/marketing.ts.
 */
import { useCallback, useState, type ReactElement } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Clock, MapPin, Quote as QuoteIcon, ShieldCheck, Umbrella } from "lucide-react";
import { headlineServices, insights, projects, testimonials, trustMarks, type TrustMark } from "@/content/marketing";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/system/Reveal";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { cn } from "@/lib/cn";

const ICONS: Record<TrustMark["icon"], typeof ShieldCheck> = { ShieldCheck, BadgeCheck, Umbrella, MapPin, Clock };

/** Two headline services, photograph first, edge to edge. */
export function HeadlineServices(): ReactElement {
  return (
    <Section
      eyebrow="Our services"
      title={`Part P registered electricians in ${site.address.city}, Bath and North Somerset`}
      space="lg"
      containerSize="bleed"
    >
      <ul className="grid gap-y-16 sm:grid-cols-2 sm:gap-x-0">
        {headlineServices.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 0.08} className="flex flex-col">
            <img src={s.image} alt={s.alt} width={1600} height={1067} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
            <div className="mx-auto flex max-w-xl flex-1 flex-col items-center px-6 pt-12 text-center sm:px-10">
              <h3 className="text-h3">{s.title}</h3>
              <p className="mt-6 text-ink-3">{s.body}</p>
              <div className="mt-auto pt-10">
                <ButtonLink to={s.to}>More info</ButtonLink>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** The pale band: who we are, one photograph, one action. */
export function Welcome(): ReactElement {
  return (
    <Section tone="surface-2" eyebrow="Welcome" title="Professionalism and expertise, in writing" space="lg">
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <Reveal>
          <img
            src="/images/wiring-08.webp"
            alt="Electrician kneeling at an open distribution board with a multimeter on the shelf beside him"
            width={1360}
            height={2417}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full object-cover"
            style={{ objectPosition: "58% 22%" }}
          />
        </Reveal>
        <Reveal delay={0.08} className="prose-soft">
          <p>
            {site.name} offers a full range of electrical work across {site.address.city} and the surrounding towns — from moving a
            single light switch to a complete rewire. Every electrician on the van is qualified to BS 7671 and works to a written
            scope agreed before anything is lifted.
          </p>
          <p>
            Finding a prompt, reliable electrician is not easy. We are enrolled on a government-approved competent person scheme for
            Part P, insured to £5m, and every notifiable job leaves with a certificate and a Building Control notification — so you
            can be sure of both the professionalism and the paperwork.
          </p>
          <div className="pt-10">
            <ButtonLink to="/about">More info</ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/** Five reasons, in the drawing-office register: a line icon over two lines of serif. */
export function TrustStrip(): ReactElement {
  return (
    <section aria-label="Why choose us" className="border-b border-line bg-bg py-16 sm:py-20">
      <Container size="xl">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {trustMarks.map((m, i) => {
            const Icon = ICONS[m.icon];
            return (
              <Reveal as="li" key={m.lines.join(" ")} delay={i * 0.06} className="flex flex-col items-center text-center">
                <Icon aria-hidden className="size-11 text-accent" strokeWidth={1.25} />
                <p className="font-display mt-6 text-xl leading-snug text-ink sm:text-2xl">
                  {m.lines[0]}
                  <br />
                  {m.lines[1]}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/** Eight photographs, four across, no gutter — the work itself as the page's widest band. */
export function ProjectMosaic(): ReactElement {
  return (
    <section aria-label="Recent projects" className="bg-dark">
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => (
          <li key={p.title} className="group relative isolate overflow-hidden">
            <img
              src={p.image}
              alt={p.alt}
              width={1600}
              height={1067}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
            />
            <div aria-hidden className="tile-scrim" />
            <p className="font-display absolute inset-x-0 bottom-0 p-6 text-center text-lg leading-snug text-dark-ink sm:text-xl lg:p-8">
              {p.title}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Three explainers on the pale band, as white cards. */
export function Insights(): ReactElement {
  return (
    <Section tone="surface-2" eyebrow="Featured reading" title={`Insights from ${site.name}`} space="lg">
      <ul className="grid gap-8 md:grid-cols-3">
        {insights.map((post, i) => (
          <Reveal as="li" key={post.title} delay={i * 0.08} className="flex flex-col bg-surface">
            <img src={post.image} alt={post.alt} width={1600} height={1067} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            <div className="flex flex-1 flex-col p-8">
              <h3 className="font-display text-2xl leading-snug">{post.title}</h3>
              <p className="mt-4 text-ink-3">{post.excerpt}</p>
              <div className="mt-auto pt-8">
                <ButtonLink to="/services" size="sm">
                  Read more
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** One review at a time, stepped by hairline arrows. No autoplay: reading is not a slideshow. */
export function Testimonials(): ReactElement {
  const [i, setI] = useState(0);
  const step = useCallback((d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length), []);
  const t = testimonials[i]!;

  return (
    <Section eyebrow="What our customers say" title="Reviews from around Bristol" space="md" containerSize="md">
      <div className="relative text-center">
        <QuoteIcon aria-hidden className="mx-auto size-10 text-accent" strokeWidth={1.25} />
        <div aria-live="polite" className="mt-8 min-h-[20rem] sm:min-h-[13.5rem]">
          <h3 className="font-display text-2xl sm:text-3xl">{t.title}</h3>
          <blockquote className="mt-6 text-lead text-ink-3">
            <p>{t.quote}</p>
          </blockquote>
          <p className="label mt-8 text-ink-2">
            {t.author} · {t.place}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous review"
            className="grid size-12 place-items-center border border-ink/25 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-dark-ink"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <p className="label text-ink-3 tabular" aria-hidden>
            {i + 1} / {testimonials.length}
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next review"
            className="grid size-12 place-items-center border border-ink/25 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-dark-ink"
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </Section>
  );
}

/** The green field. The page's only saturated band, and the page's last word. */
export function ContactBand({ className }: { className?: string }): ReactElement {
  return (
    <Section
      id="quote"
      tone="accent"
      title="Request a quote"
      lead="Tell us what the job is. We reply within one business day — or call the number in the header for anything urgent."
      space="md"
      containerSize="md"
      className={cn(className)}
    >
      <QuoteForm tone="accent" />
    </Section>
  );
}
