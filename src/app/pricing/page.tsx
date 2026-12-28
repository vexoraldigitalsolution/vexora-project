import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";
import { pricingFaqs, pricingTiers } from "@/data/pricing";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent fixed-scope sprints, full product builds, and dedicated engineering retainers from Vexora.",
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Transparent engagement models"
            description="Choose a focused 2-week sprint, a milestone-based product build, or ongoing senior engineering capacity."
            align="center"
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.id}
                className={cn(
                  "flex flex-col justify-between p-8",
                  tier.highlighted &&
                    "border-primary ring-2 ring-primary/15 shadow-md",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-xl font-bold text-foreground">
                      {tier.name}
                    </h2>
                    {tier.highlighted ? (
                      <Badge variant="primary">Most Popular</Badge>
                    ) : null}
                  </div>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-mono text-4xl font-bold tracking-tight text-foreground">
                      {tier.price}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted">
                    {tier.billingNote}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-border pt-6">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <Button
                    href={tier.ctaHref}
                    variant={tier.highlighted ? "primary" : "outline"}
                    size="lg"
                    className="w-full"
                  >
                    {tier.ctaLabel}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-20">
            <SectionHeading
              eyebrow="FAQ"
              title="Common pricing questions"
              align="center"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {pricingFaqs.map((faq) => (
                <Card key={faq.question} className="p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
