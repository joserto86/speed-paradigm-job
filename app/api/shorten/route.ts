import { NextResponse } from "next/server";
import { createShortUrl } from "@/lib/short-url-service";
import { getPublicOrigin } from "@/lib/public-url";
import { isStrategy, validateUrl } from "@/lib/url-validator";
import type { ShortenRequest } from "@/types/url";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo debe ser JSON válido." },
      { status: 400 },
    );
  }

  if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json(
      { error: "El cuerpo debe ser un objeto JSON." },
      { status: 400 },
    );
  }

  const body = payload as Partial<ShortenRequest>;
  const validation = validateUrl(body.url);
  if (!validation.success || !isStrategy(body.strategy)) {
    return NextResponse.json(
      {
        error: !validation.success
          ? validation.error
          : "Estrategia no válida.",
      },
      { status: 400 },
    );
  }

  try {
    const record = await createShortUrl(validation.url, body.strategy);
    const shortUrl = new URL(
      `/${record.shortCode}`,
      getPublicOrigin(),
    ).toString();
    return NextResponse.json(
      {
        originalUrl: record.originalUrl,
        shortCode: record.shortCode,
        strategy: record.strategy,
        shortUrl,
      },
      { status: 201 },
    );
  } catch (error) {
    if (error instanceof Error && error.name === "ShortCodeConflictError") {
      return NextResponse.json(
        { error: "No se pudo generar un código único. Inténtalo de nuevo." },
        { status: 409 },
      );
    }
    console.error("Short URL creation failed", error);
    return NextResponse.json(
      { error: "No se pudo crear la URL corta." },
      { status: 500 },
    );
  }
}
