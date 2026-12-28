import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Card, Container, SectionHeading } from "@/components/ui";
import { blogPosts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog & Engineering Notes",
  description:
    "Articles on Next.js, Cloudflare Workers, design systems, and Laravel architecture from the Vexora team.",
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Blog"
            title="Engineering notes & product insights"
            description="Practical guides from our team on modern web architecture, design systems, and edge performance."
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Card
                key={post.slug}
                hover
                className="flex flex-col justify-between p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="primary">{post.category}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-foreground">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>{post.author}</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedAt}
                    </span>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
