import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge, Button, Container } from "@/components/ui";

const stats = [
  { value: "45+", label: "Products Shipped" },
  { value: "98/100", label: "Avg. Lighthouse Score" },
  { value: "94%", label: "Client Retention" },
  { value: "< 24h", label: "Response SLA" },
];

/** Primary above-the-fold hero section with value proposition, CTAs, and studio metrics. */
export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary-soft/50 via-background to-background py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="primary" className="mx-auto">
            Digital Product &amp; Engineering Studio
          </Badge>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            We engineer web products that{" "}
            <span className="text-primary">ship fast</span> and scale cleanly.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Vexora partners with ambitious startups and growing enterprises to
            design brand systems, build Next.js &amp; Laravel platforms, and
            deploy resilient cloud experiences on Cloudflare.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Button href="/contact" size="lg">
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/portfolio" variant="outline" size="lg">
              View Our Work
            </Button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Next.js &amp; TypeScript Experts
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Cloudflare Edge Ready
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Transparent Fixed &amp; Sprint Pricing
            </span>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs sm:grid-cols-4 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-muted sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
