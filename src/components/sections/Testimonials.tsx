import { Quote } from "lucide-react";
import { Card, Container, SectionHeading } from "@/components/ui";
import type { Testimonial } from "@/types";

const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Vexora took our reporting portal from a sluggish legacy app to a sub-second product our analysts genuinely enjoy using.",
    author: "Elena Vance",
    role: "VP of Product",
    company: "Northstar Capital",
  },
  {
    id: "t2",
    quote:
      "Their design system and Cloudflare migration lifted our mobile conversion by 42% within the first month after launch.",
    author: "Marcus Chen",
    role: "Head of Digital",
    company: "Kanso Living",
  },
  {
    id: "t3",
    quote:
      "Rare combination of sharp UI craft and disciplined engineering. Communication was clear and every milestone landed on time.",
    author: "Dr. Nadia Patel",
    role: "Operations Director",
    company: "CareBridge Clinics",
  },
];

/** Client social proof section with 3-column testimonial cards. */
export function Testimonials() {
  return (
    <section className="border-t border-border bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Client Feedback"
          title="Trusted by product teams"
          description="Hear from founders and engineering leaders we have partnered with."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between">
              <div>
                <Quote className="h-6 w-6 text-primary/40" aria-hidden="true" />
                <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <div className="text-sm font-semibold text-foreground">
                  {item.author}
                </div>
                <div className="text-xs text-muted">
                  {item.role}, {item.company}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
