/**
 * Buttons in the "Green Field" contract are hard rectangles of uppercase, widely
 * letterspaced label type. There are exactly three: a solid green one for the page's own
 * ground, a hairline outline for photographic and green fields, and an ink outline for
 * secondary actions on paper.
 *
 * The a11y rules are not optional: >= 44px min height on md/lg, focus ring inherited from
 * base CSS (white inside `.on-dark`), disabled keeps contrast, icon-only passes aria-label.
 */
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2.5 text-center uppercase select-none " +
    "font-body font-medium tracking-[0.14em] " +
    "transition-[background-color,color,border-color] duration-200 ease-out-soft " +
    "disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        /** The page's call to action. Solid green, white label. */
        primary: "bg-accent text-accent-ink hover:bg-accent-hover",
        /** Near-black fill — used once per page at most, for contrast against the green. */
        secondary: "bg-ink text-dark-ink hover:bg-dark-2",
        /** Hairline on paper. */
        outline: "border border-ink/35 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-dark-ink",
        /** Hairline on a photograph or on the green field. Wrap the parent in `.on-dark`. */
        onDark: "border border-dark-ink/85 bg-transparent text-dark-ink hover:bg-dark-ink hover:text-ink hover:border-dark-ink",
        /** Inline text action. */
        link: "min-h-0 px-0 tracking-[0.08em] text-accent underline decoration-1 underline-offset-[6px] hover:text-accent-hover",
      },
      size: {
        sm: "min-h-11 px-6 text-[0.75rem]",
        md: "min-h-12 px-8 text-[0.8125rem]",
        lg: "min-h-14 px-10 text-[0.875rem]",
        icon: "size-11 p-0 tracking-normal",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonStyles>;

type ButtonProps = Variants &
  ComponentPropsWithoutRef<"button"> & {
    leading?: ReactNode;
    trailing?: ReactNode;
  };

export function Button({ variant, size, className, leading, trailing, children, type = "button", ...rest }: ButtonProps): ReactElement {
  return (
    <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
      {leading}
      {children}
      {trailing}
    </button>
  );
}

type LinkProps = Variants & {
  to: string;
  className?: string;
  children: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  /** External or tel:/mailto: links render a plain <a>. */
  external?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({ to, variant, size, className, leading, trailing, children, external, ...rest }: LinkProps): ReactElement {
  const classes = cn(buttonStyles({ variant, size }), className);
  const isSpecial = /^(https?:|tel:|mailto:|#)/.test(to);
  if (external || isSpecial) {
    const newTab = /^https?:/.test(to);
    return (
      <a href={to} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {leading}
        {children}
        {trailing}
      </a>
    );
  }
  return (
    <Link to={to} className={classes} {...rest}>
      {leading}
      {children}
      {trailing}
    </Link>
  );
}
