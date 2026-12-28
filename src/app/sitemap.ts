import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/portfolio";
import { services } from "@/data/services";
import { getSiteUrl } from "@/lib/seo";

// Phase 9: Complete Dynamic Sitemap covering static and SSG routes
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/portfolio",
    "/about",
    "/pricing",
    "/blog",
    "/contact",
    "/legal/privacy-policy",
    "/legal/terms-of-service",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
  }));

  const portfolioRoutes = caseStudies.map((project) => ({
    url: `${baseUrl}/portfolio/${project.slug}`,
    lastModified: now,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...portfolioRoutes,
    ...blogRoutes,
  ];
}
