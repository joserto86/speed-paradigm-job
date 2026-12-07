CREATE TABLE "short_urls" (
  "id" TEXT NOT NULL,
  "originalUrl" TEXT NOT NULL,
  "shortCode" TEXT NOT NULL,
  "strategy" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "short_urls_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "short_urls_shortCode_key" ON "short_urls"("shortCode");
