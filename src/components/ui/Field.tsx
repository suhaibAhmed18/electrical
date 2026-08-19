/**
 * Form primitives with the a11y wiring done once: <label for>, aria-describedby for hint +
 * error, aria-invalid, aria-required, and an error slot that stays in the layout (no CLS).
 * Works with react-hook-form `register` — pass `error={errors.x?.message}`.
 *
 * Two tones, because the contract puts the same form on two grounds:
 *  - `paper`  — label above a hairline box, ink on white.
 *  - `accent` — the green field: the label sits INSIDE a white hairline rectangle with the
 *               control beneath it, which is the reference's signature form treatment.
 */
import { createContext, forwardRef, useContext, useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FieldTone = "paper" | "accent";

interface FieldCtx {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
  tone: FieldTone;
}
const Ctx = createContext<FieldCtx | null>(null);

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: string | undefined;
  required?: boolean;
  /** Visually hide the label (still announced). */
  hideLabel?: boolean;
  tone?: FieldTone;
  className?: string;
  children: ReactNode;
}

export function Field({ label, hint, error, required = false, hideLabel = false, tone = "paper", className, children }: FieldProps): ReactElement {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = `${id}-err`;
  const describedBy = [hintId, error ? errId : undefined].filter(Boolean).join(" ") || undefined;
  const onAccent = tone === "accent";

  return (
    <Ctx.Provider value={{ id, describedBy, invalid: Boolean(error), required, tone }}>
      <div className={cn("flex flex-col", onAccent ? "gap-0" : "gap-2", className)}>
        <div
          className={cn(
            onAccent && "flex flex-col border bg-transparent px-4 pt-3 transition-colors",
            onAccent && (error ? "border-dark-ink bg-danger/25" : "border-dark-ink/85 focus-within:border-dark-ink"),
          )}
        >
          <label
            htmlFor={id}
            className={cn(
              hideLabel && "sr-only",
              onAccent ? "label text-[0.75rem] text-dark-ink" : "text-sm font-medium text-ink",
            )}
          >
            {label}
            {required && (
              <span aria-hidden className={cn("ms-1", onAccent ? "text-dark-ink" : "text-danger")}>
                *
              </span>
            )}
          </label>
          {hint && (
            <p id={hintId} className={cn("text-sm", onAccent ? "text-dark-ink-2" : "mt-0.5 text-ink-3")}>
              {hint}
            </p>
          )}
          {children}
        </div>
        {/* Error slot always occupies one line so validation never shifts layout. */}
        <p
          id={errId}
          role={error ? "alert" : undefined}
          className={cn("min-h-6 pt-1 text-sm", onAccent ? "text-dark-ink" : "text-danger", !error && "invisible")}
        >
          {error ?? " "}
        </p>
      </div>
    </Ctx.Provider>
  );
}

function useField(): FieldCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Input/Textarea/Select must be inside <Field>");
  return ctx;
}

const PAPER =
  "w-full min-h-12 border bg-surface px-4 text-base text-ink placeholder:text-ink-3 " +
  "border-line-strong hover:border-ink-3 focus:border-accent aria-[invalid=true]:border-danger transition-colors duration-150";

/** On the green field the box is drawn by <Field>; the control itself is invisible chrome. */
const ACCENT =
  "w-full min-h-12 border-0 bg-transparent pb-2 text-base text-dark-ink caret-dark-ink outline-none placeholder:text-dark-ink-2 focus:outline-none";

const control = (tone: FieldTone): string => (tone === "accent" ? ACCENT : PAPER);

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input">>(function Input({ className, ...rest }, ref) {
  const f = useField();
  return (
    <input
      ref={ref}
      id={f.id}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(control(f.tone), className)}
      {...rest}
    />
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<"textarea">>(function Textarea({ className, rows = 4, ...rest }, ref) {
  const f = useField();
  return (
    <textarea
      ref={ref}
      id={f.id}
      rows={rows}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(control(f.tone), f.tone === "accent" ? "min-h-40 resize-y" : "min-h-28 py-3", className)}
      {...rest}
    />
  );
});

const CHEVRON = (stroke: string): string =>
  `data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22${stroke}%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>`;

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select">>(function Select({ className, children, style, ...rest }, ref) {
  const f = useField();
  const onAccent = f.tone === "accent";
  return (
    <select
      ref={ref}
      id={f.id}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(control(f.tone), "appearance-none bg-[length:16px] bg-[position:right_0.25rem_center] bg-no-repeat pe-10", !onAccent && "bg-[position:right_1rem_center]", className)}
      style={{ backgroundImage: `url("${CHEVRON(onAccent ? "%23ffffff" : "%235f646d")}")`, ...style }}
      {...rest}
    >
      {children}
    </select>
  );
});

/** A group of radios/checkboxes with a real <fieldset>/<legend>. */
export function Fieldset({
  legend,
  hint,
  error,
  className,
  children,
}: {
  legend: ReactNode;
  hint?: ReactNode;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}): ReactElement {
  const id = useId();
  return (
    <fieldset
      className={cn("min-w-0 border-0 p-0", className)}
      aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
      aria-invalid={error ? true : undefined}
    >
      <legend className="mb-2 text-sm font-medium text-ink">{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm text-ink-3">
          {hint}
        </p>
      )}
      {children}
      <p id={`${id}-err`} role={error ? "alert" : undefined} className={cn("min-h-5 text-sm text-danger", !error && "invisible")}>
        {error ?? " "}
      </p>
    </fieldset>
  );
}

/** A standalone checkbox with its label — used for the consent rows on the green field. */
export function CheckboxRow({
  label,
  tone = "paper",
  className,
  ...rest
}: ComponentPropsWithoutRef<"input"> & { label: ReactNode; tone?: FieldTone }): ReactElement {
  const id = useId();
  const onAccent = tone === "accent";
  return (
    <div className={cn("flex items-start gap-4", className)}>
      <input
        id={id}
        type="checkbox"
        className={cn(
          "mt-0.5 size-6 shrink-0 appearance-none border bg-transparent",
          onAccent
            ? "border-dark-ink/85 checked:bg-dark-ink checked:shadow-[inset_0_0_0_4px_var(--color-accent)]"
            : "border-line-strong checked:border-accent checked:bg-accent checked:shadow-[inset_0_0_0_4px_#fff]",
        )}
        {...rest}
      />
      <label htmlFor={id} className={cn("text-sm leading-relaxed", onAccent ? "text-dark-ink" : "text-ink-3")}>
        {label}
      </label>
    </div>
  );
}

/** Radio or checkbox rendered as a selectable card; the input stays a real input. */
export function ChoiceCard({
  type = "radio",
  label,
  description,
  className,
  ...rest
}: ComponentPropsWithoutRef<"input"> & { label: ReactNode; description?: ReactNode }): ReactElement {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        "relative flex cursor-pointer items-start gap-3 border border-line-strong bg-surface p-4 hover:border-ink-3",
        "has-[:checked]:border-accent has-[:checked]:bg-accent-soft",
        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent has-[:focus-visible]:outline-offset-2",
        className,
      )}
    >
      <input id={id} type={type} className="mt-1 size-4 shrink-0 accent-accent" {...rest} />
      <span className="flex flex-col">
        <span className="font-medium text-ink">{label}</span>
        {description && <span className="text-sm text-ink-3">{description}</span>}
      </span>
    </label>
  );
}
