import { ArrowRight } from "lucide-react";
import { Button, Container } from "@/components/ui";

/** High-contrast bottom call-to-action banner driving visitors to Contact or Pricing. */
export function CtaBanner() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-foreground px-6 py-14 text-center text-background shadow-lg sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to build your next digital product?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-slate-300">
            Tell us about your timeline, goals, and technical stack. We&apos;ll
            reply within one business day with a clear plan.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/contact" size="lg" variant="primary">
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              href="/pricing"
              size="lg"
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-800"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
