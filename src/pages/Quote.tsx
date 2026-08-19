import type { ReactElement } from "react";
import { Clock, Phone, ShieldCheck } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { QuoteForm } from "@/components/forms/QuoteForm";

const PROMISES = [
  { Icon: Clock, text: "A reply within one business day, and a call back the same day if you ask for one." },
  { Icon: ShieldCheck, text: "A fixed price after a survey — not an estimate from a photograph." },
  { Icon: Phone, text: "A 24 hour fault line for anything live, smoking or dead." },
];

export default function Quote(): ReactElement {
  return (
    <>
      <Meta route={routeFor("/quote")} />
      <PageHero
        eyebrow="Request a quote"
        title="Tell us about the job."
        lead="The more you can say about the property and the circuits, the closer the first number will be."
        image="/images/socket-02.webp"
        alt="Electrician kneeling to fit a socket into a plastered wall beside a window"
        position="55% 40%"
      />

      <Section space="lg" containerSize="lg">
        <div className="grid gap-16 text-start lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-24">
          <div>
            <p className="eyebrow">What happens next</p>
            <ul className="mt-8 space-y-8">
              {PROMISES.map(({ Icon, text }) => (
                <li key={text} className="flex gap-5">
                  <Icon aria-hidden className="mt-1 size-6 shrink-0 text-accent" strokeWidth={1.5} />
                  <p className="text-ink-3">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-12 border-t border-line pt-10">
              <p className="label text-ink-3">Or call us</p>
              <ButtonLink to={telHref(site.phone.e164)} variant="outline" className="mt-5" leading={<Phone aria-hidden className="size-4" />}>
                {site.phone.display}
              </ButtonLink>
            </div>
          </div>

          <div className="border border-line bg-surface-3 p-8 sm:p-12">
            <QuoteForm />
          </div>
        </div>
      </Section>
    </>
  );
}
