import type { ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { summariseHours } from "@/lib/format";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/system/Reveal";
import { ContactBand, Testimonials, TrustStrip } from "@/components/home/blocks";

const STEPS = [
  {
    n: "01",
    title: "Survey",
    body: "We look at the board, the earthing arrangement and the circuits before we price anything. No quote is issued from a photograph.",
  },
  {
    n: "02",
    title: "Fixed quote",
    body: "One written price with the scope on it. If something is found behind a wall, you hear about it before it is done, not after.",
  },
  {
    n: "03",
    title: "Install",
    body: "Dust sheets down, circuits staged so you are never without power overnight, and the site left tidier than we found it.",
  },
  {
    n: "04",
    title: "Test & certify",
    body: "Dead and live testing, a labelled circuit schedule, and the certificate in your inbox — with the Building Control notification where the work is notifiable.",
  },
];

export default function About(): ReactElement {
  return (
    <>
      <Meta route={routeFor("/about")} />
      <PageHero
        eyebrow="About us"
        title={`${site.name}. Since ${site.foundingYear}.`}
        lead="A small Bristol firm that would rather measure twice than come back twice."
        image="/images/street-01.webp"
        alt="Row of Victorian terraced houses along a quiet residential street"
        position="50% 60%"
      />

      <Section eyebrow="Who we are" title="Precision is the whole point" space="lg" containerSize="md">
        <div className="prose-soft prose-measure mx-auto text-start">
          <p>
            A vernier is a scale that reads the fraction between the marks. We named the firm after it because that is the difference
            between electrical work that passes and electrical work you can rely on: the loop impedance actually measured, the RCD
            actually timed, the schedule actually filled in.
          </p>
          <p>
            We have worked on {site.address.city} housing stock since {site.foundingYear} — Victorian terraces with rewireable fuses,
            sixties semis with borrowed neutrals, new extensions that need a supply that will still be adequate when the car charges
            overnight. Every electrician here is qualified to BS 7671, enrolled on a government-approved competent person scheme for
            Part P, and insured to £5m.
          </p>
          <p>
            We are open {summariseHours(site.hours).toLowerCase()}, and the fault line answers around the clock.
          </p>
        </div>
      </Section>

      <Section tone="surface-2" eyebrow="How a job runs" title="Four steps, every time" space="lg">
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 0.08} className="border-t border-ink/15 pt-6 text-start">
              <p className="label text-accent tabular">{s.n}</p>
              <h3 className="font-display mt-4 text-2xl">{s.title}</h3>
              <p className="mt-4 text-ink-3">{s.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <TrustStrip />
      <Testimonials />
      <ContactBand />
    </>
  );
}
