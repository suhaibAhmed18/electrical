/**
 * Interior-page banner. The header bar is fixed and transparent at the top of every page,
 * so any page that is not the home hero opens with this: a photograph, a scrim, and the
 * page title in Cardo. It owns the top padding that clears the bar.
 */
import type { ReactElement, ReactNode } from "react";

interface Props {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  image: string;
  alt: string;
  position?: string;
}

export function PageHero({ eyebrow, title, lead, image, alt, position = "50% 50%" }: Props): ReactElement {
  return (
    <section className="on-dark relative isolate flex min-h-[62svh] flex-col justify-end overflow-hidden bg-dark text-dark-ink">
      <img
        src={image}
        alt={alt}
        width={1600}
        height={1067}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 -z-10 size-full object-cover"
        style={{ objectPosition: position }}
      />
      <div aria-hidden className="photo-scrim -z-10" />
      <div className="mx-auto w-full max-w-[92rem] px-6 pb-20 pt-40 sm:px-10 sm:pb-24">
        <p className="eyebrow text-dark-ink">{eyebrow}</p>
        <h1 className="text-h1 mt-6 max-w-4xl text-dark-ink">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lead text-dark-ink-2">{lead}</p>}
      </div>
    </section>
  );
}
