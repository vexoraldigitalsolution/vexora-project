import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms";
import { Card, Container, SectionHeading } from "@/components/ui";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with Vexora. Send us your project brief and receive a clear plan within one business day.",
};

const highlights = [
  {
    icon: Clock,
    title: "Fast Response",
    description: "Every enquiry is reviewed by a senior engineer within 24 hours.",
  },
  {
    icon: MessageSquare,
    title: "Clear Scope & Estimate",
    description: "We follow up with timeline options, milestones, and transparent pricing.",
  },
  {
    icon: ShieldCheck,
    title: "NDA Friendly",
    description: "Happy to sign your mutual NDA before reviewing sensitive specs.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something together"
            description="Share your goals, timeline, and technical requirements. We'll respond within one business day."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-semibold text-foreground hover:text-primary"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              </Card>

              <div className="space-y-4">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface text-primary border border-border">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h2 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <Card className="p-8 text-sm text-muted">
                    Loading contact form...
                  </Card>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
