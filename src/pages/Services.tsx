import type { ReactElement } from "react";
import { Check } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { services } from "@/content/marketing";
import { breadcrumb } from "@/lib/schema";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/system/Reveal";
import { ContactBand, ProjectMosaic, TrustStrip } from "@/components/home/blocks";

export default function Services(): ReactElement {
  return (
    <>
      <Meta route={routeFor("/services")} jsonLd={[breadcrumb(site, [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]} />
      <PageHero
        eyebrow="Our services"
        title="Everything from one socket to a full rewire."
        lead={`Domestic and small-commercial electrical work across ${site.address.city} and the surrounding towns, priced from a survey and signed off with a certificate.`}
        image="/images/interior-03.webp"
        alt="Kitchen with a backlit glass display cabinet and a faceted glass pendant over the counter"
        position="50% 45%"
      />

      <Section eyebrow="What we do" title="Six things we are asked for most" space="lg">
        <ul className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:gap-x-20">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 2) * 0.08} className="border-t border-line pt-8 text-start">
              <h3 className="font-display text-2xl leading-snug sm:text-[1.75rem]">{s.title}</h3>
              <p className="mt-5 text-ink-3">{s.body}</p>
              <ul className="mt-6 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-ink-2">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </Section>

      <TrustStrip />
      <ProjectMosaic />

      <Section tone="surface-2" eyebrow="Where we work" title={`${site.address.city} and the towns around it`} space="md" containerSize="md">
        <ul className="flex flex-wrap justify-center gap-x-3 gap-y-3">
          {site.serviceAreas.map((a) => (
            <li key={a} className="label border border-ink/20 px-4 py-2 text-ink-2">
              {a}
            </li>
          ))}
        </ul>
      </Section>

      <ContactBand />
    </>
  );
}
