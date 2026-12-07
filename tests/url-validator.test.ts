import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isStrategy, validateUrl } from "../src/lib/url-validator.ts";

describe("validateUrl", () => {
  it("accepts http and https URLs", () => {
    assert.deepEqual(validateUrl(" https://example.com/path?q=1 "), {
      success: true,
      url: "https://example.com/path?q=1",
    });
  });

  it("rejects empty, unsupported and malformed URLs", () => {
    assert.equal(validateUrl(" ").success, false);
    assert.equal(validateUrl("ftp://example.com").success, false);
    assert.equal(validateUrl("not a url").success, false);
  });

  it("accepts only configured strategies", () => {
    assert.equal(isStrategy("numeric"), true);
    assert.equal(isStrategy("unknown"), false);
    assert.equal(isStrategy(null), false);
  });
});
