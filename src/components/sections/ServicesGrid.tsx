import Link from "next/link";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Button, Card, Container, SectionHeading } from "@/components/ui";
import { services } from "@/data/services";
import type { Service } from "@/types";

const iconMap: Record<Service["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  palette: Palette,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  cloud: Cloud,
  sparkles: Sparkles,
};

/** 6-card services overview grid linking to individual service detail pages. */
export function ServicesGrid() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Capabilities"
            title="End-to-end product design and engineering"
            description="From brand architecture to edge-deployed web applications, every engagement is built for measurable business outcomes."
          />
          <Button href="/services" variant="outline" className="shrink-0">
            All Services
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card key={service.slug} hover className="flex flex-col justify-between">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    Explore service
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
