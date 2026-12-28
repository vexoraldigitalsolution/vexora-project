import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Button, Card, Container } from "@/components/ui";
import { caseStudies, getCaseStudyBySlug } from "@/data/portfolio";

export function generateStaticParams() {
  return caseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: `${project.title} — ${project.client}`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = caseStudies
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All Case Studies
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">{project.category}</Badge>
              <span className="font-mono text-xs text-muted">
                {project.client} &middot; {project.year} &middot;{" "}
                {project.duration}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                Start a Similar Project
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Explore Services
              </Button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-xs sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center sm:text-left">
                <div className="font-mono text-2xl font-bold text-primary sm:text-3xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-muted sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-8">
              <h2 className="text-xl font-bold text-foreground">
                The Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.challenge}
              </p>
            </Card>

            <Card className="p-8">
              <h2 className="text-xl font-bold text-foreground">
                Our Solution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {project.solution}
              </p>
            </Card>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            <Card className="p-8 lg:col-span-2">
              <h2 className="text-xl font-bold text-foreground">
                Verified Outcomes
              </h2>
              <ul className="mt-5 space-y-3">
                {project.results.map((result) => (
                  <li
                    key={result}
                    className="flex items-start gap-2.5 text-sm text-foreground sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8">
              <h2 className="text-xl font-bold text-foreground">Tech Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="primary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          <div className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-foreground">
              More Case Studies
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <Card key={item.slug} hover className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{item.category}</Badge>
                    <span className="font-mono text-xs font-semibold text-primary">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{item.summary}</p>
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    Read case study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
