/**
 * One quote form, two grounds. It is the green band on the home page and the body of
 * /quote, so the validation, the honeypot and the success state exist in exactly one place.
 *
 * BACKEND: `onSubmit` is where a real endpoint goes. Nothing leaves the demo.
 */
import { useState, type ReactElement } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CheckboxRow, Field, Input, Select, Textarea, type FieldTone } from "@/components/ui/Field";
import { cn } from "@/lib/cn";

export const quoteSchema = z.object({
  firstName: z.string().trim().min(2, "Please enter your first name."),
  lastName: z.string().trim().min(1, "Please enter your last name."),
  email: z.email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s.-]{7,20}$/, "Enter a phone number we can call back."),
  postcode: z.string().trim().min(3, "Enter your postcode so we can confirm coverage."),
  service: z.string().min(1, "Choose the work you need."),
  message: z.string().trim().max(2000, "Keep it under 2000 characters.").optional(),
  consent: z.literal(true, { error: "Please agree before sending." }),
  // Honeypot: real users never fill this. A backend drops submissions where it is set.
  company: z.string().max(0).optional(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export const QUOTE_SERVICES = [
  "EV chargepoint installation",
  "Rewire or new circuits",
  "Consumer unit / fuse board",
  "EICR or landlord certificate",
  "Lighting design",
  "Fault finding",
  "Something else",
];

export function QuoteForm({ tone = "paper" }: { tone?: FieldTone }): ReactElement {
  const [sent, setSent] = useState<QuoteInput | null>(null);
  const onAccent = tone === "accent";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuoteInput>({ resolver: zodResolver(quoteSchema), defaultValues: { service: "" } });

  const onSubmit = async (data: QuoteInput) => {
    // BACKEND: POST /api/quotes with `data`; respond 201 { id }.
    await new Promise((r) => setTimeout(r, 400));
    setSent(data);
  };

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn("border p-8 sm:p-10", onAccent ? "border-dark-ink/85 text-dark-ink" : "border-line bg-surface-3 text-ink")}
      >
        <CheckCircle2 aria-hidden className={cn("size-9", onAccent ? "text-dark-ink" : "text-accent")} strokeWidth={1.5} />
        <h3 className="text-h3 mt-5">Thank you, {sent.firstName} — we have your request.</h3>
        <p className={cn("mt-4", onAccent ? "text-dark-ink-2" : "text-ink-3")}>
          Someone will call {sent.phone} within one business day. This is a demonstration site, so nothing was actually sent — in a
          live build our server would have received:
        </p>
        <pre
          className={cn(
            "mt-6 overflow-x-auto p-4 text-xs leading-relaxed",
            onAccent ? "bg-dark/25 text-dark-ink" : "bg-surface-2 text-ink-2",
          )}
        >
          {JSON.stringify(sent, null, 2)}
        </pre>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-6 sm:grid-cols-2">
      <Field label="First name" required tone={tone} error={errors.firstName?.message}>
        <Input autoComplete="given-name" {...register("firstName")} />
      </Field>
      <Field label="Last name" required tone={tone} error={errors.lastName?.message}>
        <Input autoComplete="family-name" {...register("lastName")} />
      </Field>
      <Field label="Email" required tone={tone} error={errors.email?.message}>
        <Input type="email" inputMode="email" autoComplete="email" {...register("email")} />
      </Field>
      <Field label="Phone" required tone={tone} error={errors.phone?.message}>
        <Input type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} />
      </Field>
      <Field label="Postcode" required tone={tone} error={errors.postcode?.message}>
        <Input autoComplete="postal-code" {...register("postcode")} />
      </Field>
      <Field label="What do you need?" required tone={tone} error={errors.service?.message}>
        <Select {...register("service")}>
          <option value="">Choose…</option>
          {QUOTE_SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Message" tone={tone} error={errors.message?.message} className="sm:col-span-2">
        <Textarea {...register("message")} />
      </Field>

      <div className="hidden" aria-hidden>
        <label htmlFor="company">Company</label>
        <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="sm:col-span-2">
        <CheckboxRow tone={tone} label="I agree that my data will be used and stored so that Vernier Electrical can reply to this request." {...register("consent")} />
        <p
          role={errors.consent ? "alert" : undefined}
          className={cn("min-h-6 pt-1 text-sm", onAccent ? "text-dark-ink" : "text-danger", !errors.consent && "invisible")}
        >
          {errors.consent?.message ?? " "}
        </p>
      </div>

      <div className="mt-4 sm:col-span-2 sm:justify-self-center">
        <Button type="submit" size="lg" variant={onAccent ? "onDark" : "primary"} disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? "Sending…" : "Request quote"}
        </Button>
      </div>
    </form>
  );
}
