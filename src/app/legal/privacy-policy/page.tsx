import type { Metadata } from "next";
import { Badge, Container } from "@/components/ui";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your personal information.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container size="md">
        <Badge variant="outline">Legal</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-foreground/90 sm:text-base">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              1. Information We Collect
            </h2>
            <p className="mt-2 text-muted">
              When you submit a project enquiry or contact {siteConfig.name}, we
              collect the details you provide — such as your name, email
              address, company name, and project brief — solely to respond to
              your request.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              2. How We Use Information
            </h2>
            <p className="mt-2 text-muted">
              We use your contact information to evaluate project inquiries,
              prepare proposals, and communicate regarding active engagements. We
              never sell or rent personal data to third parties.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              3. Security &amp; Retention
            </h2>
            <p className="mt-2 text-muted">
              All traffic to this site is encrypted via HTTPS. Enquiry records
              are retained only as long as necessary to fulfill business
              communications or legal obligations.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">
              4. Contact
            </h2>
            <p className="mt-2 text-muted">
              For privacy requests or data deletion, email{" "}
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
