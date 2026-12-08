"use client";

import { useState } from "react";

export function CopyShortUrlButton({ shortUrl }: { shortUrl: string }) {
  const [message, setMessage] = useState("");

  async function copyShortUrl() {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setMessage("URL corta copiada.");
    } catch {
      setMessage("No se pudo copiar la URL corta. Puedes abrirla y copiarla manualmente.");
    }
  }

  return (
    <span className="mt-3 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={copyShortUrl}
        className="rounded-lg border border-sky-300 px-3 py-1.5 text-xs font-bold text-sky-700 transition hover:border-sky-500 hover:text-sky-900 focus:outline-none focus:ring-4 focus:ring-sky-100"
      >
        Copiar URL corta
      </button>
      <span role="status" aria-live="polite" className="text-xs text-slate-600">
        {message}
      </span>
    </span>
  );
}
