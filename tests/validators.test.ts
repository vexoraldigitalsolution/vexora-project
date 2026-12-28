import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validateEnquiry } from "../src/lib/validators.ts";

describe("validateEnquiry", () => {
  it("accepts a valid enquiry payload and trims whitespace", () => {
    const result = validateEnquiry({
      name: "  Alex Morgan  ",
      email: "  alex@example.com ",
      company: " Acme ",
      service: "web-and-saas-engineering",
      budget: "$15,000 – $30,000",
      message: "We need a Next.js + Laravel portal built in 6 weeks.",
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, {});
    assert.equal(result.data.name, "Alex Morgan");
    assert.equal(result.data.email, "alex@example.com");
    assert.equal(result.data.company, "Acme");
  });

  it("rejects short names, invalid emails, and short messages", () => {
    const result = validateEnquiry({
      name: "A",
      email: "not-an-email",
      message: "Hi",
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.name);
    assert.ok(result.errors.email);
    assert.ok(result.errors.message);
  });
});
