import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const root = new URL("../", import.meta.url);

async function source(path: string): Promise<string> {
  return readFile(new URL(path, root), "utf8");
}

describe("URLs route integration", () => {
  it("keeps deterministic links between the home and URLs routes", async () => {
    const navigation = await source("src/components/Navigation.tsx");
    const home = await source("app/page.tsx");
    const urls = await source("app/urls/page.tsx");

    assert.match(navigation, /href="\/"[\s\S]*>Inicio</);
    assert.match(navigation, /href="\/urls"[\s\S]*>URLs generadas</);
    assert.match(home, /<UrlForm \/>/);
    assert.match(urls, /<UrlList searchParams=\{searchParams\} \/>/);
  });

  it("defines loading and recoverable error boundaries for /urls", async () => {
    const loading = await source("app/urls/loading.tsx");
    const error = await source("app/urls/error.tsx");

    assert.match(loading, /aria-busy="true"/);
    assert.match(loading, /Cargando URLs/);
    assert.match(error, /"use client"/);
    assert.match(error, /No se pudieron cargar las URLs/);
    assert.match(error, /reset: \(\) => void/);
    assert.match(error, /onClick=\{reset\}/);
  });

  it("distinguishes an empty database from an unmatched strategy filter", async () => {
    const list = await source("src/components/UrlList.tsx");

    assert.match(list, /No hay coincidencias para estos filtros/);
    assert.match(list, /Limpiar filtros/);
    assert.match(list, /Todavía no hay URLs generadas/);
    assert.match(list, /Crear URL/);
    assert.match(list, /getUrlListEmptyState/);
    assert.match(list, /<CopyShortUrlButton shortUrl=\{shortUrl\} \/>/);
    assert.match(list, /id="startDate" name="startDate" type="date"/);
    assert.match(list, /id="endDate" name="endDate" type="date"/);
    assert.match(list, /id="originalUrl" name="originalUrl" type="search"/);
    assert.match(list, /aria-label="Abrir URL corta"/);
  });

  it("keeps sorting in the filter form and resets pagination by omission", async () => {
    const list = await source("src/components/UrlList.tsx");

    assert.match(list, /name="sortBy" value=\{query\.sortBy\}/);
    assert.match(list, /name="sortOrder" value=\{query\.sortOrder\}/);
    assert.doesNotMatch(list, /name="page" value=\{query\.page\}/);
  });

  it("keeps copy feedback client-side without receiving a code or secret", async () => {
    const button = await source("src/components/CopyShortUrlButton.tsx");

    assert.match(button, /"use client"/);
    assert.match(button, /navigator\.clipboard\.writeText\(shortUrl\)/);
    assert.match(button, /URL corta copiada/);
    assert.match(button, /No se pudo copiar/);
    assert.doesNotMatch(button, /shortCode|secret|token/);
  });
});
