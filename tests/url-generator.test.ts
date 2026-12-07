import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CODE_LENGTH, generateCode } from "../src/lib/url-generator.ts";
import type { Strategy } from "../src/types/url.ts";

const allowed: Record<Strategy, RegExp> = {
  alphanumeric: /^[A-Za-z0-9]+$/,
  alphabetic: /^[A-Za-z]+$/,
  numeric: /^[0-9]+$/,
};

describe("generateCode", () => {
  for (const strategy of Object.keys(allowed) as Strategy[]) {
    it(`generates a ${strategy} code with the default length`, () => {
      const code = generateCode(strategy);
      assert.equal(code.length, CODE_LENGTH);
      assert.match(code, allowed[strategy]);
    });
  }
});
