import { STRATEGIES, type Strategy } from "../types/url.ts";
export const MAX_URL_LENGTH = 2048;
export function isStrategy(value: unknown): value is Strategy {
  return (
    typeof value === "string" &&
    (STRATEGIES as readonly string[]).includes(value)
  );
}

export function validateUrl(
  value: unknown,
): { success: true; url: string } | { success: false; error: string } {
  if (typeof value !== "string" || value.trim() === "") {
    return { success: false, error: "Introduce una URL." };
  }
  const url = value.trim();
  if (url.length > MAX_URL_LENGTH) {
    return { success: false, error: "La URL es demasiado larga." };
  }
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        success: false,
        error: "Solo se permiten URLs http y https.",
      };
    }
    if (!parsed.hostname || parsed.username || parsed.password) {
      return { success: false, error: "La URL no es válida." };
    }
  } catch {
    return { success: false, error: "Introduce una URL válida." };
  }
  return { success: true, url };
}
