import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentPropsWithoutRef<"div"> & { size?: "sm" | "md" | "lg" | "xl" | "full" | "bleed" };

const SIZES = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[92rem]",
  full: "max-w-none",
  /** Edge to edge: no max width AND no gutter, for full-bleed photographic bands. */
  bleed: "max-w-none",
};

/** Horizontal page gutter + max width. Sites tune the widths, not the gutters. */
export function Container({ size = "lg", className, ...rest }: Props): ReactElement {
  return <div className={cn("mx-auto w-full", size !== "bleed" && "px-5 sm:px-8 lg:px-12", SIZES[size], className)} {...rest} />;
}
