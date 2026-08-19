import { useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "bg" | "surface-2" | "surface-3" | "dark" | "accent";

const TONES: Record<Tone, string> = {
  bg: "bg-bg text-ink",
  "surface-2": "bg-surface-2 text-ink",
  "surface-3": "bg-surface-3 text-ink",
  dark: "bg-dark text-dark-ink on-dark",
  accent: "bg-accent text-accent-ink on-dark",
};

type Props = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  tone?: Tone;
  /** Renders the eyebrow + serif h2 header block and wires aria-labelledby. */
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** Vertical rhythm. Vary this between bands; identical padding everywhere reads as a template. */
  space?: "sm" | "md" | "lg" | "xl";
  containerSize?: "sm" | "md" | "lg" | "xl" | "full" | "bleed";
  /** The contract centres section headers; `start` is the deliberate exception. */
  align?: "start" | "center";
  headerAside?: ReactNode;
};

const SPACE = {
  sm: "py-14 sm:py-20",
  md: "py-20 sm:py-28",
  lg: "py-24 sm:py-36",
  xl: "py-28 sm:py-44",
};

export function Section({
  tone = "bg",
  eyebrow,
  title,
  lead,
  space = "md",
  containerSize = "lg",
  align = "center",
  headerAside,
  className,
  children,
  ...rest
}: Props): ReactElement {
  const id = useId();
  const headingId = title ? `${id}-title` : undefined;
  const onDarkTone = tone === "dark" || tone === "accent";
  return (
    <section className={cn(TONES[tone], SPACE[space], className)} aria-labelledby={headingId} {...rest}>
      <Container size={containerSize}>
        {(eyebrow || title || lead) && (
          <div
            className={cn(
              "mb-12 sm:mb-16",
              align === "center" && "mx-auto max-w-3xl text-center",
              headerAside && "flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between sm:text-start",
            )}
          >
            <div>
              {eyebrow && <p className={cn("eyebrow", onDarkTone && "text-dark-ink")}>{eyebrow}</p>}
              {title && (
                <h2 id={headingId} className={cn("text-h2", eyebrow && "mt-5")}>
                  {title}
                </h2>
              )}
              {lead && (
                <p className={cn("mt-6 text-lead", align === "center" && "mx-auto max-w-2xl", tone === "accent" ? "text-dark-ink" : tone === "dark" ? "text-dark-ink-2" : "text-ink-3")}>{lead}</p>
              )}
            </div>
            {headerAside && <div className="shrink-0">{headerAside}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
