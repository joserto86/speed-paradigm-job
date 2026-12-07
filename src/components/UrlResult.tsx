import type { ShortenResponse } from "@/types/url";

export function UrlResult({
  result,
  copied,
  onCopy,
}: {
  result: ShortenResponse;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <section
      aria-labelledby="result-title"
      className="space-y-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4"
    >
      <h2 id="result-title" className="text-sm font-bold text-emerald-900">
        Tu URL corta está lista
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          className="min-w-0 flex-1 truncate rounded-xl border border-emerald-200 bg-white px-4 py-3 font-semibold text-sky-700 underline decoration-sky-200 underline-offset-4"
          href={result.shortUrl}
        >
          {result.shortUrl}
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
        >
          {copied ? "¡Copiada!" : "Copiar"}
        </button>
      </div>
    </section>
  );
}
