import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  buildUrlOrderBy,
  buildUrlWhere,
  createUrlQueryHref,
  getUrlListEmptyState,
  normalizePage,
  parseUrlQuery,
  type UrlQuery,
} from "../src/lib/url-query.ts";

describe("parseUrlQuery", () => {
  it("uses safe defaults for missing and invalid values", () => {
    assert.deepEqual(parseUrlQuery({}), {
      strategy: "all",
      startDate: undefined,
      endDate: undefined,
      originalUrl: undefined,
      sortBy: "createdAt",
      sortOrder: "desc",
      page: 1,
    });
    assert.deepEqual(
      parseUrlQuery({
        strategy: "unsupported",
        sortBy: "unknown",
        sortOrder: "sideways",
        page: "0",
      }),
      {
        strategy: "all",
        startDate: undefined,
        endDate: undefined,
        originalUrl: undefined,
        sortBy: "createdAt",
        sortOrder: "desc",
        page: 1,
      },
    );
  });

  it("accepts configured values and safely uses the first repeated value", () => {
    assert.deepEqual(
      parseUrlQuery({
        strategy: ["numeric", "alphabetic"],
        sortBy: ["originalUrl", "createdAt"],
        sortOrder: ["asc", "desc"],
        page: ["3", "2"],
      }),
      {
        strategy: "numeric",
        startDate: undefined,
        endDate: undefined,
        originalUrl: undefined,
        sortBy: "originalUrl",
        sortOrder: "asc",
        page: 3,
      },
    );
  });
});

describe("buildUrlOrderBy", () => {
  it("builds the selected order and stable id tie-breaker", () => {
    const query: UrlQuery = {
      strategy: "all",
      startDate: undefined,
      endDate: undefined,
      originalUrl: undefined,
      sortBy: "strategy",
      sortOrder: "asc",
      page: 1,
    };

    assert.deepEqual(buildUrlOrderBy(query), [{ strategy: "asc" }, { id: "asc" }]);
  });
});

describe("normalizePage", () => {
  it("keeps valid pages and resets pages beyond the result range", () => {
    assert.equal(normalizePage(2, 4), 2);
    assert.equal(normalizePage(0, 4), 1);
    assert.equal(normalizePage(5, 4), 1);
  });
});

describe("createUrlQueryHref", () => {
  const defaults: Pick<UrlQuery, "strategy" | "startDate" | "endDate" | "originalUrl" | "sortBy" | "sortOrder"> = {
    strategy: "all",
    startDate: undefined,
    endDate: undefined,
    originalUrl: undefined,
    sortBy: "createdAt",
    sortOrder: "desc",
  };

  it("omits default query values and page one", () => {
    assert.equal(createUrlQueryHref(defaults, 1), "/urls");
  });

  it("serializes active filters, sorting and page values", () => {
    assert.equal(
      createUrlQueryHref({ strategy: "numeric", startDate: undefined, endDate: undefined, originalUrl: undefined, sortBy: "originalUrl", sortOrder: "asc" }, 3),
      "/urls?strategy=numeric&sortBy=originalUrl&sortOrder=asc&page=3",
    );
  });

  it("preserves every active query dimension while changing the page", () => {
    const query: UrlQuery = {
      strategy: "alphabetic",
      startDate: undefined,
      endDate: undefined,
      originalUrl: undefined,
      sortBy: "createdAt",
      sortOrder: "asc",
      page: 4,
    };

    assert.equal(
      createUrlQueryHref(query, 2),
      "/urls?strategy=alphabetic&sortOrder=asc&page=2",
    );
  });

  it("serializes dates and original URL safely while preserving sorting and page", () => {
    const query: UrlQuery = {
      strategy: "numeric",
      startDate: "2026-01-02",
      endDate: "2026-01-31",
      originalUrl: "example.com/a?x=1&y=2",
      sortBy: "originalUrl",
      sortOrder: "asc",
      page: 8,
    };
    const href = createUrlQueryHref(query, query.page);
    assert.equal(
      href,
      "/urls?strategy=numeric&startDate=2026-01-02&endDate=2026-01-31&originalUrl=example.com%2Fa%3Fx%3D1%26y%3D2&sortBy=originalUrl&sortOrder=asc&page=8",
    );
    assert.deepEqual(parseUrlQuery(Object.fromEntries(new URLSearchParams(href.split("?")[1]))), query);
  });

  it("supports all approved strategy and sorting combinations", () => {
    for (const strategy of ["all", "alphanumeric", "alphabetic", "numeric"] as const) {
      for (const sortBy of ["createdAt", "originalUrl", "strategy"] as const) {
        for (const sortOrder of ["asc", "desc"] as const) {
          for (const page of [1, 2, 7]) {
            const query: UrlQuery = { strategy, startDate: undefined, endDate: undefined, originalUrl: undefined, sortBy, sortOrder, page };
            const serialized = Object.fromEntries(
              new URLSearchParams(createUrlQueryHref(query, page).split("?")[1] ?? ""),
            );
            assert.deepEqual(parseUrlQuery(serialized), query);
          }
        }
      }
    }
  });
});

describe("buildUrlWhere", () => {
  it("combines strategy, inclusive UTC date boundaries and a safe URL contains filter", () => {
    const where = buildUrlWhere({
      strategy: "alphabetic",
      startDate: "2026-02-01",
      endDate: "2026-02-28",
      originalUrl: "example.com/needs?x=1",
      sortBy: "createdAt",
      sortOrder: "desc",
      page: 1,
    });
    assert.deepEqual(where, {
      strategy: "alphabetic",
      createdAt: {
        gte: new Date("2026-02-01T00:00:00.000Z"),
        lte: new Date("2026-02-28T23:59:59.999Z"),
      },
      originalUrl: { contains: "example.com/needs?x=1", mode: "insensitive" },
    });
  });

  it("ignores malformed dates and arbitrary query fields", () => {
    const query = parseUrlQuery({
      startDate: "2026-02-31",
      endDate: "not-a-date",
      originalUrl: "   ",
      where: "strategy=admin",
      strategy: "numeric",
    });
    assert.deepEqual(query, {
      strategy: "numeric",
      startDate: undefined,
      endDate: undefined,
      originalUrl: undefined,
      sortBy: "createdAt",
      sortOrder: "desc",
      page: 1,
    });
    assert.deepEqual(buildUrlWhere(query), { strategy: "numeric" });
  });
});

describe("getUrlListEmptyState", () => {
  it("offers URL creation only when the unfiltered database is empty", () => {
    assert.equal(getUrlListEmptyState({ strategy: "all", startDate: undefined, endDate: undefined, originalUrl: undefined }, 0), "create");
    assert.equal(getUrlListEmptyState({ strategy: "all", startDate: undefined, endDate: undefined, originalUrl: undefined }, 2), "clear-filters");
  });

  it("offers clearing filters when a strategy has no matches", () => {
    assert.equal(getUrlListEmptyState({ strategy: "numeric", startDate: undefined, endDate: undefined, originalUrl: undefined }, 0), "clear-filters");
  });
});
