import { useId, useState, type ReactElement, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  id: string;
  q: ReactNode;
  a: ReactNode;
}

/**
 * WAI-ARIA disclosure pattern: a real <button aria-expanded aria-controls> per item, panel
 * region labelled by its button. Single-open by default. Works with the keyboard for free.
 */
export function Accordion({ items, defaultOpen, className }: { items: AccordionItem[]; defaultOpen?: string; className?: string }): ReactElement {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const btnId = `${base}-${item.id}-btn`;
        const panelId = `${base}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <h3 className="m-0 text-base font-normal">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-start text-h3 font-medium hover:text-accent"
              >
                <span>{item.q}</span>
                <ChevronDown aria-hidden className={cn("size-5 shrink-0 transition-transform duration-300 ease-out-soft", isOpen && "rotate-180")} />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="pb-6 text-ink-2 prose-measure"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
