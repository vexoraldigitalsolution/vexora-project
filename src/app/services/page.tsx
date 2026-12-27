import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";
import { services } from "@/data/services";
import { serviceIconMap } from "@/lib/service-icons";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Vexora's web engineering, design systems, mobile apps, headless commerce, Cloudflare optimization, and AI automation services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Services"
            title="Engineering & design capabilities built to ship"
            description="Every engagement combines senior product design, clean TypeScript engineering, and measurable performance benchmarks."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact" size="lg">
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/pricing" variant="outline" size="lg">
              View Pricing Tiers
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => {
              const Icon = serviceIconMap[service.icon];
              return (
                <Card
                  key={service.slug}
                  hover
                  className="flex flex-col justify-between p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="outline">
                        <Clock className="h-3.5 w-3.5" />
                        {service.timeline}
                      </Badge>
                    </div>

                    <h2 className="mt-6 text-2xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.features.map((feature) => (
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

                  <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                    >
                      View deliverables &amp; FAQs
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Button
                      href={`/contact?service=${service.slug}`}
                      variant="secondary"
                      size="sm"
                    >
                      Enquire
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
