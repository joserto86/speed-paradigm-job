export const STRATEGIES = ["alphanumeric", "alphabetic", "numeric"] as const;
export type Strategy = (typeof STRATEGIES)[number];
export interface ShortenRequest {
  url: string;
  strategy: string;
}

export interface ShortenResponse {
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  strategy: Strategy;
}
