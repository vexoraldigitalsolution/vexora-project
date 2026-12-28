import { blogPosts, getBlogPostBySlug } from "../data/blog.ts";
import { caseStudies, getCaseStudyBySlug } from "../data/portfolio.ts";
import { pricingTiers } from "../data/pricing.ts";
import { getServiceBySlug, services } from "../data/services.ts";
import type { BlogPost, CaseStudy, PricingTier, Service } from "../types/index.ts";

// Phase 12: Typed API client adapter for future Laravel Backend.
// Automatically falls back to static src/data/* when LARAVEL_API_BASE_URL is unset.

export function getLaravelApiBaseUrl(): string | null {
  const raw = process.env.LARAVEL_API_BASE_URL?.trim();
  return raw ? raw.replace(/\/$/, "") : null;
}

async function fetchFromLaravel<T>(path: string): Promise<T | null> {
  const baseUrl = getLaravelApiBaseUrl();
  if (!baseUrl) return null;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (process.env.LARAVEL_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.LARAVEL_API_TOKEN}`;
  }

  try {
    const res = await fetch(`${baseUrl}${path}`, {
      headers,
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T } | T;
    if (json && typeof json === "object" && "data" in json && json.data !== undefined) {
      return json.data;
    }
    return json as T;
  } catch {
    return null;
  }
}

export async function fetchServices(): Promise<Service[]> {
  return (await fetchFromLaravel<Service[]>("/api/v1/services")) ?? services;
}

export async function fetchServiceBySlug(slug: string): Promise<Service | undefined> {
  return (
    (await fetchFromLaravel<Service>(`/api/v1/services/${encodeURIComponent(slug)}`)) ??
    getServiceBySlug(slug)
  );
}

export async function fetchPortfolio(): Promise<CaseStudy[]> {
  return (await fetchFromLaravel<CaseStudy[]>("/api/v1/portfolio")) ?? caseStudies;
}

export async function fetchCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  return (
    (await fetchFromLaravel<CaseStudy>(`/api/v1/portfolio/${encodeURIComponent(slug)}`)) ??
    getCaseStudyBySlug(slug)
  );
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  return (await fetchFromLaravel<BlogPost[]>("/api/v1/blog")) ?? blogPosts;
}

export async function fetchBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (
    (await fetchFromLaravel<BlogPost>(`/api/v1/blog/${encodeURIComponent(slug)}`)) ??
    getBlogPostBySlug(slug)
  );
}

export async function fetchPricingTiers(): Promise<PricingTier[]> {
  return (await fetchFromLaravel<PricingTier[]>("/api/v1/pricing")) ?? pricingTiers;
}
