import { Prisma } from "@prisma/client";
import { generateCode } from "@/lib/url-generator";
import { prisma } from "@/lib/prisma";
import type { Strategy } from "@/types/url";

const MAX_ATTEMPTS = 5;

export async function createShortUrl(originalUrl: string, strategy: Strategy) {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const shortCode = generateCode(strategy);
    try {
      return await prisma.shortUrl.create({
        data: { originalUrl, shortCode, strategy },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        continue;
      }
      throw error;
    }
  }
  const error = new Error("Could not allocate a unique short code");
  error.name = "ShortCodeConflictError";
  throw error;
}
