import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge, Button, Card, Container, SectionHeading } from "@/components/ui";
import { caseStudies } from "@/data/portfolio";

/** Showcase of featured client case studies with impact metrics. */
export function FeaturedWork() {
  const featured = caseStudies.filter((item) => item.featured !== false);

  return (
    <section className="border-y border-border bg-surface py-20 sm:py-24">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Proven results across industries"
            description="A look at recent platforms, headless storefronts, and design systems shipped by our team."
          />
          <Button href="/portfolio" variant="outline" className="shrink-0">
            View Portfolio
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <Card key={project.slug} hover className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent">{project.category}</Badge>
                  <span className="font-mono text-xs font-semibold text-primary">
                    {project.metric}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {project.client}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  Read case study
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
