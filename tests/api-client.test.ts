import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  fetchBlogPostBySlug,
  fetchBlogPosts,
  fetchCaseStudyBySlug,
  fetchPortfolio,
  fetchPricingTiers,
  fetchServiceBySlug,
  fetchServices,
  getLaravelApiBaseUrl,
} from "../src/lib/api-client.ts";

describe("Laravel API client adapter (fallback mode)", () => {
  it("returns null base URL when LARAVEL_API_BASE_URL is unset", () => {
    delete process.env.LARAVEL_API_BASE_URL;
    assert.equal(getLaravelApiBaseUrl(), null);
  });

  it("falls back cleanly to static datasets for all resources", async () => {
    const allServices = await fetchServices();
    assert.ok(allServices.length >= 6);
    const firstService = await fetchServiceBySlug(allServices[0].slug);
    assert.equal(firstService?.title, allServices[0].title);

    const portfolio = await fetchPortfolio();
    assert.ok(portfolio.length >= 5);
    const firstCase = await fetchCaseStudyBySlug(portfolio[0].slug);
    assert.equal(firstCase?.client, portfolio[0].client);

    const posts = await fetchBlogPosts();
    assert.ok(posts.length >= 3);
    const firstPost = await fetchBlogPostBySlug(posts[0].slug);
    assert.equal(firstPost?.title, posts[0].title);

    const tiers = await fetchPricingTiers();
    assert.ok(tiers.length >= 3);
  });
});
