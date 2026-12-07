"use client";
import { useState } from "react";
import { StrategySelector } from "@/components/StrategySelector";
import { UrlResult } from "@/components/UrlResult";
import { isStrategy, validateUrl } from "@/lib/url-validator";
import type { ShortenResponse, Strategy } from "@/types/url";

type Status = "idle" | "processing" | "success" | "error";
export function UrlForm() {
  const [url, setUrl] = useState("");
  const [strategy, setStrategy] = useState<Strategy>("alphanumeric");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<ShortenResponse | null>(null);
  const [copied, setCopied] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setCopied(false);
    const validation = validateUrl(url);

    if (!validation.success || !isStrategy(strategy)) {
      setStatus("error");
      setMessage(
        !validation.success
          ? validation.error
          : "Selecciona una estrategia válida.",
      );
      return;
    }

    setStatus("processing");
    setMessage("");
    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: validation.url, strategy }),
      });
      const data = (await response.json()) as {
        error?: string;
      } & Partial<ShortenResponse>;
      if (
        !response.ok ||
        !data.originalUrl ||
        !data.shortCode ||
        !data.shortUrl ||
        !data.strategy
      ) {
        throw new Error(data.error ?? "No se pudo acortar la URL.");
      }
      setResult(data as ShortenResponse);
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Ha ocurrido un error inesperado.",
      );
    }
  }
  async function copy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
    } catch {
      setStatus("error");
      setMessage("No se pudo copiar. Puedes seleccionar el enlace manualmente.");
    }
  }

  return (
    <section
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-sky-100/60 sm:p-8"
    >
      <form onSubmit={submit} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="url" className="text-sm font-bold text-slate-800">
            URL original
          </label>
          <input
            id="url"
            name="url"
            type="url"
            inputMode="url"
            autoComplete="url"
            required
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://www.ejemplo.com/articulo"
            maxLength={2048}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
          />
        </div>
        <StrategySelector value={strategy} onChange={setStrategy} />
        <button
          type="submit"
          disabled={status === "processing"}
          className="w-full rounded-xl bg-sky-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-sky-200 transition hover:bg-sky-700 disabled:cursor-wait disabled:opacity-70 focus:outline-none focus:ring-4 focus:ring-sky-200"
        >
          {status === "processing" ? "Acortando…" : "Acortar URL"}
        </button>
      </form>
      {status === "processing" && (
        <p role="status" className="mt-4 text-sm text-slate-500">
          Generando tu enlace corto…
        </p>
      )}
      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-medium text-rose-700"
        >
          {message}
        </p>
      )}
      {status === "success" && result && (
        <div className="mt-5">
          <UrlResult result={result} copied={copied} onCopy={copy} />
        </div>
      )}
    </section>
  );
}
