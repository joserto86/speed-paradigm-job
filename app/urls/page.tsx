import { UrlList } from "@/components/UrlList";

export const metadata = { title: "URLs generadas — ShortURL", description: "Consulta las URLs cortas generadas en ShortURL." };

export default async function UrlsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <section aria-labelledby="urls-title" className="space-y-8">
        <header className="space-y-3">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-sky-600">Historial</p>
          <h1 id="urls-title" className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">URLs generadas</h1>
          <p className="max-w-2xl text-lg leading-8 text-slate-600">Consulta las URLs que has acortado.</p>
        </header>
        <UrlList searchParams={searchParams} />
      </section>
    </main>
  );
}
