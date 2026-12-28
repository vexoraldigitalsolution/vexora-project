import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { CtaBanner } from "@/components/sections";
import { Badge, Card, Container } from "@/components/ui";
import { blogPosts, getBlogPostBySlug } from "@/data/blog";
import { buildArticleJsonLd } from "@/lib/seo";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildArticleJsonLd(post)),
        }}
      />
      <article className="py-16 sm:py-24">
        <Container size="md">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All Articles
          </Link>

          <header className="mt-8 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="primary">{post.category}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-muted">
                <Calendar className="h-3.5 w-3.5" />
                {post.publishedAt}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {post.excerpt}
            </p>
            <p className="mt-4 text-sm font-medium text-foreground">
              By {post.author}
            </p>
          </header>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-foreground/90 sm:text-lg">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {related.length > 0 ? (
            <div className="mt-16 border-t border-border pt-12">
              <h2 className="text-xl font-bold text-foreground">
                More from Vexora
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {related.map((item) => (
                  <Card key={item.slug} hover className="p-6">
                    <Badge variant="outline">{item.category}</Badge>
                    <h3 className="mt-3 text-base font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-hover"
                    >
                      Read article
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </article>

      <CtaBanner />
    </>
  );
}
