import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> },
) {
  const { code } = await params;
  if (!/^[A-Za-z0-9]{6}$/.test(code)) {
    return NextResponse.json(
      { error: "URL corta no encontrada." },
      { status: 404 },
    );
  }
  const record = await prisma.shortUrl.findUnique({ where: { shortCode: code } });
  if (!record) {
    return NextResponse.json(
      { error: "URL corta no encontrada." },
      { status: 404 },
    );
  }
  return NextResponse.redirect(record.originalUrl, 302);
}
