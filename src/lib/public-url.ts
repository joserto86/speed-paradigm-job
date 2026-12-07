const FALLBACK_ORIGIN = "http://localhost:3000";

export function getPublicOrigin(): string {
  const configuredOrigin =
    process.env.NEXT_PUBLIC_APP_URL ?? process.env.APP_URL ?? FALLBACK_ORIGIN;
  try {
    const origin = new URL(configuredOrigin);
    if (origin.protocol !== "http:" && origin.protocol !== "https:") {
      throw new Error("Unsupported origin protocol");
    }
    return origin.origin;
  } catch {
    return FALLBACK_ORIGIN;
  }
}
