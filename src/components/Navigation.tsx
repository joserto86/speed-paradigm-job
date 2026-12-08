import Link from "next/link";

export function Navigation() {
  return (
    <header className="border-b border-sky-100 bg-white/80 shadow-sm">
      <nav aria-label="Navegación principal" className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8 main-nav">
        <Link href="/" className="text-lg font-black tracking-tight text-slate-950">ShortURL</Link>
        <div className="flex items-center gap-5 text-sm font-semibold">
          <Link href="/" className="text-slate-600 transition hover:text-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100">Inicio</Link>
          <Link href="/urls" className="text-slate-600 transition hover:text-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100">URLs generadas</Link>
        </div>
      </nav>
    </header>
  );
}
