import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShortURL — Acorta tus URLs",
  description: "Convierte enlaces largos en URLs cortas y fáciles de compartir.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
