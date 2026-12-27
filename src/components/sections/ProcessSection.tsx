import { Container, SectionHeading } from "@/components/ui";

const steps = [
  {
    number: "01",
    title: "Discovery & Architecture",
    description:
      "We audit your goals, user flows, and technical constraints to define a clear roadmap and system architecture.",
  },
  {
    number: "02",
    title: "Design & Prototyping",
    description:
      "Interactive wireframes, brand tokens, and accessible UI components validated before a single line of production code.",
  },
  {
    number: "03",
    title: "Engineering & QA",
    description:
      "Iterative TypeScript, Next.js, and API sprints with automated typechecking, linting, and cross-device testing.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Edge deployment on Cloudflare, SEO & Core Web Vitals tuning, and ongoing iteration as your product grows.",
  },
];

/** 4-step studio delivery workflow section. */
export function ProcessSection() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A structured process built for momentum"
          description="Clear milestones, weekly demos, and production-grade engineering from day one."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-border bg-surface-elevated p-6"
            >
              <span className="font-mono text-sm font-bold text-primary">
                {step.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
