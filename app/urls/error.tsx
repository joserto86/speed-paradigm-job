"use client";

export default function Error({
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-12 sm:px-8">
      <section role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
        <h1 className="text-2xl font-black text-rose-900">No se pudieron cargar las URLs</h1>
        <p className="mt-2 text-sm text-rose-700">Ha ocurrido un error al consultar el listado. Puedes intentarlo de nuevo.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 rounded-xl bg-rose-700 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-800 focus:outline-none focus:ring-4 focus:ring-rose-200"
        >
          Reintentar
        </button>
      </section>
    </main>
  );
}
