import { UrlForm } from "@/components/UrlForm";

export default function Home() {
  return (
    <main
      className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-5 py-12 sm:px-8"
    >
      <div className="grid w-full gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <section aria-labelledby="page-title" className="space-y-7">
          <div
            className="inline-flex items-center gap-3 rounded-full border border-sky-200 bg-white/70 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm"
          >
            <span
              aria-hidden="true"
              className="grid size-7 place-items-center rounded-full bg-sky-600 text-white"
            >
              ↗
            </span>
            ShortURL
          </div>
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-sky-600">
              Enlaces simples, compartidos mejor
            </p>
            <h1
              id="page-title"
              className="max-w-xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl"
            >
              Acorta tus URLs
            </h1>
            <p className="max-w-lg text-lg leading-8 text-slate-600">
              Transforma tus enlaces largos en enlaces cortos y fáciles de
              compartir.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Sin registros. Sin seguimiento. Solo enlaces rápidos.
          </p>
        </section>
        <UrlForm />
      </div>
    </main>
  );
}
