import { siteConfig } from "../data/site.ts";
import type { BlogPost, Service } from "../types/index.ts";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

export function buildOrganizationJsonLd() {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url,
    description: siteConfig.description,
    email: siteConfig.email,
  };
}

export function buildServiceJsonLd(service: Service) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url,
    },
    url: `${url}/services/${service.slug}`,
  };
}

export function buildArticleJsonLd(post: BlogPost) {
  const url = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url,
    },
    mainEntityOfPage: `${url}/blog/${post.slug}`,
  };
}
