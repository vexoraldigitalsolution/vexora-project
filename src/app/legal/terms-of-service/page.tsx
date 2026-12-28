import type { Metadata } from "next";
import { Badge, Container } from "@/components/ui";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms governing the use of ${siteConfig.name}'s website and digital product services.`,
};

export default function TermsOfServicePage() {
  return (
    <section className="py-16 sm:py-24">
      <Container size="md">
        <Badge variant="outline">Legal</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/90 sm:text-base">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2 text-muted">
              By accessing this website, you agree to comply with these Terms of
              Service and all applicable laws. Client engagements are governed by
              a separate Master Services Agreement (MSA) or Statement of Work
              (SOW).
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              2. Intellectual Property
            </h2>
            <p className="mt-2 text-muted">
              All brand assets, copy, and design systems on this website belong
              to {siteConfig.name} unless otherwise noted. Custom client
              deliverables transfer ownership upon final milestone settlement as
              specified in the SOW.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              3. Limitation of Liability
            </h2>
            <p className="mt-2 text-muted">
              Information on this site is provided &ldquo;as is&rdquo; for
              general informational purposes. {siteConfig.name} is not liable
              for indirect or consequential damages arising from site usage.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              4. Contact
            </h2>
            <p className="mt-2 text-muted">
              Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-primary hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
