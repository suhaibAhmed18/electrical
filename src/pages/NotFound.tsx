import type { ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound(): ReactElement {
  return (
    <>
      <Meta
        title="Page not found"
        description="That page does not exist. Head back to the homepage or get in touch and we will point you the right way."
        path="/404"
        noindex
      />
      {/* pt-24 clears the fixed header bar, which every other page clears with its own hero. */}
      <Section space="xl" className="pt-40">
        <p className="eyebrow">404</p>
        <h1 className="text-h1 mt-6">That page is not here.</h1>
        <p className="mx-auto mt-6 max-w-xl text-lead text-ink-3">The link may be old, or the address mistyped.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/">Back to home</ButtonLink>
          <ButtonLink to="/quote" variant="outline">
            Request a quote
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
