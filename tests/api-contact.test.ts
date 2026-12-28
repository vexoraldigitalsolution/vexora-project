import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { processEnquiry } from "../src/lib/contact-handler.ts";

describe("processEnquiry (POST /api/contact handler)", () => {
  it("returns 422 with field errors for invalid payload", async () => {
    const res = await processEnquiry({
      name: "A",
      email: "bad",
      message: "short",
    });
    assert.equal(res.status, 422);
    assert.equal(res.body.ok, false);
    assert.ok(res.body.errors?.name);
    assert.ok(res.body.errors?.email);
    assert.ok(res.body.errors?.message);
  });

  it("silently accepts honeypot spam submissions", async () => {
    const res = await processEnquiry({
      name: "Bot",
      email: "bot@spam.example",
      message: "Buy cheap links now!",
      website: "https://spam.example",
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.equal(res.body.id, "accepted");
  });

  it("returns 200 and a VEX reference ID for valid enquiries", async () => {
    const res = await processEnquiry({
      name: "Sara Khan",
      email: "sara@example.com",
      company: "Vexora Test",
      message: "Looking to build a custom web platform in Q1.",
    });
    assert.equal(res.status, 200);
    assert.equal(res.body.ok, true);
    assert.match(res.body.id ?? "", /^VEX-/);
  });
});
