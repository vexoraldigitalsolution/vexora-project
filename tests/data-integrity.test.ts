import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { services, getServiceBySlug } from "../src/data/services.ts";
import { caseStudies, getCaseStudyBySlug } from "../src/data/portfolio.ts";
import { blogPosts, getBlogPostBySlug } from "../src/data/blog.ts";
import { pricingTiers } from "../src/data/pricing.ts";
import { siteConfig } from "../src/data/site.ts";
import {
  buildOrganizationJsonLd,
  buildServiceJsonLd,
  buildArticleJsonLd,
} from "../src/lib/seo.ts";

describe("Catalog & SEO data integrity", () => {
  it("has unique service slugs and valid lookup", () => {
    const slugs = services.map((s) => s.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    assert.ok(services.length >= 6);
    assert.equal(getServiceBySlug(services[0].slug)?.title, services[0].title);
    assert.equal(getServiceBySlug("non-existent-slug"), undefined);
  });

  it("has unique case study slugs and non-empty metrics", () => {
    const slugs = caseStudies.map((c) => c.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const item of caseStudies) {
      assert.ok(item.metrics.length > 0);
      assert.ok(item.results.length > 0);
    }
    assert.equal(
      getCaseStudyBySlug(caseStudies[0].slug)?.client,
      caseStudies[0].client,
    );
  });

  it("has unique blog slugs and content paragraphs", () => {
    const slugs = blogPosts.map((b) => b.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const post of blogPosts) {
      assert.ok(post.content.length > 0);
    }
    assert.equal(
      getBlogPostBySlug(blogPosts[0].slug)?.title,
      blogPosts[0].title,
    );
  });

  it("has pricing tiers and valid site navigation", () => {
    assert.ok(pricingTiers.length >= 3);
    for (const tier of pricingTiers) {
      assert.ok(tier.features.length > 0);
    }
    assert.ok(siteConfig.navLinks.length >= 5);
  });

  it("builds valid JSON-LD schemas", () => {
    const org = buildOrganizationJsonLd();
    assert.equal(org["@type"], "Organization");
    const svc = buildServiceJsonLd(services[0]);
    assert.equal(svc["@type"], "Service");
    const art = buildArticleJsonLd(blogPosts[0]);
    assert.equal(art["@type"], "Article");
  });
});
