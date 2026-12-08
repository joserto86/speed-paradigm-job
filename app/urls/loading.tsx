export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-labelledby="urls-loading-title"
      className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8"
    >
      <section className="space-y-8">
        <div className="space-y-3">
          <p className="text-sm font-bold uppercase tracking-[0.24em] text-sky-600">
            Historial
          </p>
          <h1 id="urls-loading-title" className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            URLs generadas
          </h1>
        </div>
        <div role="status" className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500 shadow-sm">
          Cargando URLs…
        </div>
      </section>
    </main>
  );
}
