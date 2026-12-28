import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Button, Card, Container } from "@/components/ui";
import { getServiceBySlug, services } from "@/data/services";
import { buildServiceJsonLd } from "@/lib/seo";
import { serviceIconMap } from "@/lib/service-icons";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = serviceIconMap[service.icon];
  const otherServices = services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildServiceJsonLd(service)),
        }}
      />
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <Badge variant="primary">
                <Clock className="h-3.5 w-3.5" />
                Typical Timeline: {service.timeline}
              </Badge>
            </div>

            <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-4 text-lg font-medium text-foreground/90">
              {service.tagline}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {service.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={`/contact?service=${service.slug}`} size="lg">
                Start This Project
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/portfolio" variant="outline" size="lg">
                See Related Work
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="p-8">
              <h2 className="text-xl font-bold text-foreground">
                What&apos;s Included
              </h2>
              <ul className="mt-5 space-y-3">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-foreground sm:text-base"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8">
              <h2 className="text-xl font-bold text-foreground">
                Key Deliverables
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-foreground sm:text-base"
                  >
                    <Layers className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <Card className="p-8">
              <h2 className="text-lg font-bold text-foreground">Ideal For</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.idealFor.map((audience) => (
                  <Badge key={audience} variant="default">
                    {audience}
                  </Badge>
                ))}
              </div>
            </Card>

            <Card className="p-8">
              <h2 className="text-lg font-bold text-foreground">
                Core Tech Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <Badge key={tech} variant="primary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {service.faqs.length > 0 ? (
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {service.faqs.map((faq) => (
                  <Card key={faq.question} className="p-6">
                    <h3 className="text-base font-semibold text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-foreground">
              Explore Other Services
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {otherServices.map((other) => (
                <Card key={other.slug} hover className="p-6">
                  <h3 className="text-base font-semibold text-foreground">
                    {other.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{other.tagline}</p>
                  <Link
                    href={`/services/${other.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
                  >
                    Learn more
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
