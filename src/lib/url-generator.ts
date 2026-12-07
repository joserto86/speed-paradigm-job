import { randomInt } from "node:crypto";
import type { Strategy } from "../types/url.ts";
const CHARACTERS: Record<Strategy, string> = {
  alphanumeric: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  alphabetic: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
  numeric: "0123456789",
};
export const CODE_LENGTH = 6;
export function generateCode(
  strategy: Strategy,
  length = CODE_LENGTH,
): string {
  const characters = CHARACTERS[strategy];
  if (!characters || !Number.isInteger(length) || length < 1) {
    throw new Error("Invalid generation strategy or length");
  }
  return Array.from(
    { length },
    () => characters[randomInt(characters.length)],
  ).join("");
}
