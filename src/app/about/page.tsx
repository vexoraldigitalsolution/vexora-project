import type { Metadata } from "next";
import { ArrowRight, Code2, Compass, ShieldCheck, Zap } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vexora — our engineering philosophy, design principles, and how we help product teams ship fast.",
};

const values = [
  {
    icon: Zap,
    title: "Speed with Craft",
    description:
      "We ship weekly production increments without sacrificing code quality, accessibility, or visual polish.",
  },
  {
    icon: Code2,
    title: "Maintainable Architecture",
    description:
      "Clean TypeScript, typed API boundaries, and zero-bloat components your internal team can own with confidence.",
  },
  {
    icon: Compass,
    title: "Outcome-First Decisions",
    description:
      "Every design and technical choice is tied to measurable metrics — conversion, latency, and reliability.",
  },
  {
    icon: ShieldCheck,
    title: "Radical Transparency",
    description:
      "Clear milestones, open GitHub repos from day one, and honest estimates with no surprise change orders.",
  },
];

const milestones = [
  { value: "45+", label: "Products Launched" },
  { value: "12", label: "Countries Served" },
  { value: "98/100", label: "Median Lighthouse" },
  { value: "100%", label: "Code Ownership" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <Badge variant="primary">About Vexora</Badge>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              A product engineering studio built for modern web teams.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Vexora was founded to bridge the gap between high-craft product
              design and disciplined full-stack engineering. We partner with
              founders, SaaS leaders, and growing brands to turn complex
              requirements into fast, resilient web software.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                Work With Us
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                See Our Work
              </Button>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs sm:grid-cols-4">
            {milestones.map((item) => (
              <div key={item.label} className="text-center sm:text-left">
                <div className="font-mono text-2xl font-bold text-primary sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-medium text-muted sm:text-sm">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Principles"
            title="How we build software that lasts"
            description="Four core standards that guide every sprint, design review, and production deployment."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="p-8">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-foreground">
                    {value.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {value.description}
                  </p>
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
