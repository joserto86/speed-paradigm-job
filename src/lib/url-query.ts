import { Prisma } from "@prisma/client";
import { isStrategy } from "./url-validator.ts";

export const URL_PAGE_SIZE = 10;
export const URL_SORT_FIELDS = ["createdAt", "originalUrl", "strategy"] as const;
export const URL_SORT_ORDERS = ["asc", "desc"] as const;

export type UrlSortField = (typeof URL_SORT_FIELDS)[number];
export type UrlSortOrder = (typeof URL_SORT_ORDERS)[number];
export type UrlStrategyFilter = "all" | "alphanumeric" | "alphabetic" | "numeric";

export interface UrlQuery {
  strategy: UrlStrategyFilter;
  startDate: string | undefined;
  endDate: string | undefined;
  originalUrl: string | undefined;
  sortBy: UrlSortField;
  sortOrder: UrlSortOrder;
  page: number;
}

export type UrlListEmptyState = "create" | "clear-filters";

export function getUrlListEmptyState(
  query: Pick<UrlQuery, "strategy"> &
    Partial<Pick<UrlQuery, "startDate" | "endDate" | "originalUrl">>,
  totalResults: number,
): UrlListEmptyState {
  const hasFilters =
    query.strategy !== "all" ||
    query.startDate !== undefined ||
    query.endDate !== undefined ||
    query.originalUrl !== undefined;
  return !hasFilters && totalResults === 0 ? "create" : "clear-filters";
}

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function parsePage(value: string | undefined): number {
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : 1;
}

function parseIsoDate(value: string | undefined): string | undefined {
  if (value === undefined || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return undefined;
  }
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
    ? value
    : undefined;
}

function parseOriginalUrl(value: string | undefined): string | undefined {
  const normalized = value?.trim();
  return normalized ? normalized : undefined;
}

export function parseUrlQuery(searchParams: SearchParams): UrlQuery {
  const strategyValue = firstValue(searchParams.strategy);
  const sortByValue = firstValue(searchParams.sortBy);
  const sortOrderValue = firstValue(searchParams.sortOrder);

  return {
    strategy:
      strategyValue === "all" || strategyValue === undefined
        ? "all"
        : isStrategy(strategyValue)
          ? strategyValue
          : "all",
    startDate: parseIsoDate(firstValue(searchParams.startDate)),
    endDate: parseIsoDate(firstValue(searchParams.endDate)),
    originalUrl: parseOriginalUrl(firstValue(searchParams.originalUrl)),
    sortBy: URL_SORT_FIELDS.includes(sortByValue as UrlSortField)
      ? (sortByValue as UrlSortField)
      : "createdAt",
    sortOrder: URL_SORT_ORDERS.includes(sortOrderValue as UrlSortOrder)
      ? (sortOrderValue as UrlSortOrder)
      : "desc",
    page: parsePage(firstValue(searchParams.page)),
  };
}

export function buildUrlWhere(query: UrlQuery): Prisma.ShortUrlWhereInput {
  const where: Prisma.ShortUrlWhereInput = {};
  if (query.strategy !== "all") where.strategy = query.strategy;
  const startDate = parseIsoDate(query.startDate);
  const endDate = parseIsoDate(query.endDate);
  if (startDate !== undefined || endDate !== undefined) {
    where.createdAt = {
      ...(startDate !== undefined
        ? { gte: new Date(`${startDate}T00:00:00.000Z`) }
        : {}),
      ...(endDate !== undefined
        ? { lte: new Date(`${endDate}T23:59:59.999Z`) }
        : {}),
    };
  }
  const originalUrl = parseOriginalUrl(query.originalUrl);
  if (originalUrl !== undefined) {
    where.originalUrl = { contains: originalUrl, mode: "insensitive" };
  }
  return where;
}

export function buildUrlOrderBy(
  query: UrlQuery,
): Prisma.ShortUrlOrderByWithRelationInput[] {
  return [{ [query.sortBy]: query.sortOrder }, { id: query.sortOrder }];
}

export function getTotalPages(totalResults: number): number {
  return Math.max(1, Math.ceil(totalResults / URL_PAGE_SIZE));
}

export function normalizePage(page: number, totalPages: number): number {
  return page < 1 || page > totalPages ? 1 : page;
}

export function createUrlQueryHref(
  query: Pick<UrlQuery, "strategy" | "sortBy" | "sortOrder"> &
    Partial<Pick<UrlQuery, "startDate" | "endDate" | "originalUrl">>,
  page?: number,
): string {
  const params = new URLSearchParams();
  if (query.strategy !== "all") params.set("strategy", query.strategy);
  const startDate = parseIsoDate(query.startDate);
  const endDate = parseIsoDate(query.endDate);
  const originalUrl = parseOriginalUrl(query.originalUrl);
  if (startDate !== undefined) params.set("startDate", startDate);
  if (endDate !== undefined) params.set("endDate", endDate);
  if (originalUrl !== undefined) params.set("originalUrl", originalUrl);
  if (query.sortBy !== "createdAt") params.set("sortBy", query.sortBy);
  if (query.sortOrder !== "desc") params.set("sortOrder", query.sortOrder);
  if (page !== undefined && page > 1) params.set("page", String(page));
  const search = params.toString();
  return search ? `/urls?${search}` : "/urls";
}
