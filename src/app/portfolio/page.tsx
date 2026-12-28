import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CtaBanner, PortfolioGrid } from "@/components/sections";
import { Button, Container, SectionHeading } from "@/components/ui";
import { caseStudies, portfolioCategories } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Explore Vexora's client work across SaaS platforms, headless e-commerce, healthcare web apps, AI automation, and design systems.",
};

export default function PortfolioPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Portfolio"
            title="Products engineered for measurable impact"
            description="Selected client engagements showing the technical challenges, architecture decisions, and verified business outcomes."
          />
          <div className="mt-8">
            <Button href="/contact" size="lg">
              Discuss Your Project
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <PortfolioGrid
            projects={caseStudies}
            categories={portfolioCategories}
          />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
