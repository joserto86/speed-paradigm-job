import Link from "next/link";
import { redirect } from "next/navigation";
import { CopyShortUrlButton } from "@/components/CopyShortUrlButton";
import { getPublicOrigin } from "@/lib/public-url";
import { prisma } from "@/lib/prisma";
import {
  buildUrlOrderBy,
  buildUrlWhere,
  createUrlQueryHref,
  getTotalPages,
  getUrlListEmptyState,
  normalizePage,
  parseUrlQuery,
  URL_PAGE_SIZE,
  type UrlQuery,
} from "@/lib/url-query";

const dateFormatter = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeStyle: "short",
});
const strategyLabels = {
  all: "Todas",
  alphanumeric: "Alfanumérica",
  alphabetic: "Alfabética",
  numeric: "Numérica",
} as const;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function SortHeader({
  label,
  field,
  query,
}: {
  label: string;
  field: UrlQuery["sortBy"];
  query: UrlQuery;
}) {
  const active = query.sortBy === field;
  const nextOrder = active && query.sortOrder === "desc" ? "asc" : "desc";
  const sort = active ? (query.sortOrder === "desc" ? "descending" : "ascending") : "none";

  return (
    <th scope="col" aria-sort={sort} className="px-5 py-4 font-bold">
      <Link
        href={createUrlQueryHref({ ...query, sortBy: field, sortOrder: nextOrder })}
        className="inline-flex items-center gap-2 rounded focus:outline-none focus:ring-4 focus:ring-sky-100"
      >
        {label}
        <span aria-hidden="true">{active ? (query.sortOrder === "desc" ? "↓" : "↑") : "↕"}</span>
      </Link>
    </th>
  );
}

function UrlFilters({ query }: { query: UrlQuery }) {
  return (
    <form method="get" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
        <div className="space-y-2">
          <label htmlFor="strategy" className="text-sm font-bold text-slate-800">
            Estrategia
          </label>
          <select
            id="strategy"
            name="strategy"
            defaultValue={query.strategy}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
          >
            {Object.entries(strategyLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <label htmlFor="startDate" className="text-sm font-bold text-slate-800">
            Desde
          </label>
          <input
            id="startDate"
            name="startDate"
            type="date"
            defaultValue={query.startDate}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="endDate" className="text-sm font-bold text-slate-800">
            Hasta
          </label>
          <input
            id="endDate"
            name="endDate"
            type="date"
            defaultValue={query.endDate}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="originalUrl" className="text-sm font-bold text-slate-800">
            URL original
          </label>
          <input
            id="originalUrl"
            name="originalUrl"
            type="search"
            defaultValue={query.originalUrl}
            placeholder="Buscar URL"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-4 focus:ring-sky-100"
          />
        </div>
        <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
          <input type="hidden" name="sortBy" value={query.sortBy} />
          <input type="hidden" name="sortOrder" value={query.sortOrder} />
          <button
            type="submit"
            className="flex-1 rounded-xl bg-sky-600 px-5 py-3 font-bold text-white transition hover:bg-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-200"
          >
            Aplicar filtros
          </button>
          <Link
            href="/urls"
            className="rounded-xl border border-slate-300 px-5 py-3 text-center font-bold text-slate-700 transition hover:border-sky-400 hover:text-sky-700 focus:outline-none focus:ring-4 focus:ring-sky-100"
          >
            Limpiar
          </Link>
        </div>
      </div>
    </form>
  );
}

function Pagination({
  query,
  page,
  totalPages,
}: {
  query: UrlQuery;
  page: number;
  totalPages: number;
}) {
  const href = (target: number) => createUrlQueryHref(query, target);
  const disabledClass = "rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-400";
  const linkClass =
    "rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-700";

  return (
    <nav aria-label="Paginación de URLs" className="flex flex-wrap items-center justify-center gap-2">
      {page === 1 ? (
        <button type="button" disabled className={disabledClass}>
          Anterior
        </button>
      ) : (
        <Link href={href(page - 1)} className={linkClass}>
          Anterior
        </Link>
      )}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) =>
        number === page ? (
          <span key={number} aria-current="page" className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-bold text-white">
            {number}
          </span>
        ) : (
          <Link key={number} href={href(number)} className={linkClass}>
            {number}
          </Link>
        ),
      )}
      {page === totalPages ? (
        <button type="button" disabled className={disabledClass}>
          Siguiente
        </button>
      ) : (
        <Link href={href(page + 1)} className={linkClass}>
          Siguiente
        </Link>
      )}
    </nav>
  );
}

export async function UrlList({ searchParams }: { searchParams: SearchParams }) {
  const query = parseUrlQuery(await searchParams);
  const where = buildUrlWhere(query);
  const totalResults = await prisma.shortUrl.count({ where });
  const totalPages = getTotalPages(totalResults);
  const page = normalizePage(query.page, totalPages);
  if (page !== query.page) redirect(createUrlQueryHref(query, page));
  const records = await prisma.shortUrl.findMany({
    where,
    orderBy: buildUrlOrderBy(query),
    skip: (page - 1) * URL_PAGE_SIZE,
    take: URL_PAGE_SIZE,
  });
  const firstResult = totalResults === 0 ? 0 : (page - 1) * URL_PAGE_SIZE + 1;
  const lastResult = Math.min(page * URL_PAGE_SIZE, totalResults);
  const publicOrigin = getPublicOrigin();
  const emptyState = getUrlListEmptyState(query, totalResults);

  return (
    <div className="space-y-5">
      <UrlFilters query={query} />
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-black text-slate-950">Resultados</h2>
        <p className="text-sm text-slate-500">
          Mostrando {firstResult}-{lastResult} de {totalResults} resultados
        </p>
      </div>
      {records.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-8 text-center">
          <p className="font-semibold text-slate-800">
            {emptyState === "create" ? "Todavía no hay URLs generadas." : "No hay coincidencias para estos filtros."}
          </p>
          <p className="mt-2 text-sm text-slate-500">
            {emptyState === "create"
              ? "Crea tu primera URL corta desde la página de inicio."
              : "Prueba a cambiar los filtros o límpialos para ver todas las URLs."}
          </p>
          {emptyState === "create" ? (
            <Link href="/" className="mt-5 inline-flex rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-bold text-white">
              Crear URL
            </Link>
          ) : (
            <Link href="/urls" className="mt-5 inline-flex rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-bold text-slate-700">
              Limpiar filtros
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <caption className="sr-only">URLs generadas</caption>
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <SortHeader label="URL original" field="originalUrl" query={query} />
                <th scope="col" className="px-5 py-4 font-bold">
                  URL corta
                </th>
                <SortHeader label="Estrategia" field="strategy" query={query} />
                <SortHeader label="Fecha de creación" field="createdAt" query={query} />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.map((record) => {
                const shortUrl = new URL(`/${record.shortCode}`, publicOrigin).toString();

                return (
                  <tr key={record.id} className="align-top text-slate-700">
                    <td className="max-w-sm break-all px-5 py-4">{record.originalUrl}</td>
                    <td className="max-w-xs break-all px-5 py-4">
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        href={shortUrl}
                        aria-label="Abrir URL corta"
                        className="font-semibold text-sky-700 underline decoration-sky-200 underline-offset-4 hover:text-sky-900"
                      >
                        Abrir URL corta
                      </a>
                      <span className="sr-only">: {shortUrl}</span>
                      <CopyShortUrlButton shortUrl={shortUrl} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-4">{record.strategy}</td>
                    <td className="whitespace-nowrap px-5 py-4">
                      <time dateTime={record.createdAt.toISOString()}>{dateFormatter.format(record.createdAt)}</time>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination query={query} page={page} totalPages={totalPages} />
    </div>
  );
}
