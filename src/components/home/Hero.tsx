/**
 * The signature block: a full-bleed photograph carrying one line of Cardo and one hairline
 * button, crossfading between three frames.
 *
 * Motion rules: autoplay never starts under prefers-reduced-motion, pauses on hover and on
 * keyboard focus inside the region, and every frame is reachable from the dots without it.
 * LCP rule: frame one is eager with fetchpriority=high; the rest are lazy.
 */
import { useCallback, useEffect, useRef, useState, type ReactElement } from "react";
import { slides } from "@/content/marketing";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const INTERVAL = 6500;

export function Hero(): ReactElement {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(false);

  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  const active = slides[index]!;

  const go = useCallback((next: number) => setIndex(((next % slides.length) + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || reduce.current || slides.length < 2) return;
    const t = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearInterval(t);
  }, [paused]);

  return (
    <section
      className="on-dark relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-dark text-dark-ink"
      aria-roledescription="carousel"
      aria-label="Featured work"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={cn("absolute inset-0 -z-10 transition-opacity duration-[1200ms] ease-in-out-soft", i === index ? "opacity-100" : "opacity-0")}
          aria-hidden={i !== index}
        >
          <img
            src={s.image}
            alt={s.alt}
            className="size-full object-cover"
            style={{ objectPosition: s.position ?? "50% 50%" }}
            width={1600}
            height={1067}
            loading={i === 0 ? "eager" : "lazy"}
            decoding={i === 0 ? "sync" : "async"}
            {...(i === 0 ? { fetchPriority: "high" as const } : {})}
          />
          <div aria-hidden className="photo-scrim" />
        </div>
      ))}

      {/* ONE h1 on the page: the copy swaps with the frame rather than stacking three of them. */}
      <div key={index} className="mx-auto flex w-full max-w-[92rem] animate-[hero-in_700ms_cubic-bezier(0.16,1,0.3,1)_both] flex-col items-center px-6 pb-28 pt-32 text-center sm:px-10">
        <h1 className="text-display mx-auto max-w-5xl text-dark-ink drop-shadow-[0_2px_24px_rgba(0,0,0,0.45)]">{active.headline}</h1>
        <div className="mt-10 flex justify-center sm:mt-12">
          <ButtonLink to={active.cta.to} variant="onDark" size="lg">
            {active.cta.label}
          </ButtonLink>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-10 z-10 flex justify-center gap-4">
          {slides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show slide ${i + 1} of ${slides.length}: ${s.headline}`}
              aria-current={i === index || undefined}
              className="hit-target size-3 rounded-pill border border-dark-ink/70 transition-colors duration-300 aria-[current]:border-accent aria-[current]:bg-accent"
            />
          ))}
        </div>
      )}
    </section>
  );
}
