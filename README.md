# ShortURL — Acortador de URLs

Aplicación web para acortar URLs construida con Next.js (App Router) y TypeScript. Permite introducir una URL, elegir una estrategia de generación de identificadores y obtener un enlace corto que redirige a la URL original.

Incluye una pantalla principal para crear enlaces y una pantalla de historial con filtros, ordenación y paginación en servidor.

## Características

- Acortado de URLs con validación de entrada.
- Tres estrategias de generación de códigos:
  - **Alfanumérica** (`alphanumeric`): letras mayúsculas, minúsculas y números (62 caracteres).
  - **Alfabética** (`alphabetic`): solo letras (52 caracteres).
  - **Numérica** (`numeric`): solo dígitos (10 caracteres).
- Generación aleatoria con `crypto.randomInt()` de Node.js.
- Códigos de 6 caracteres con comprobación de unicidad y reintentos ante colisión.
- Copia de la URL corta al portapapeles.
- Redirección HTTP 302 desde la URL corta a la original.
- Historial en `/urls` con:
  - 10 resultados por página (paginación en servidor).
  - Filtro por estrategia, rango de fechas y búsqueda por URL original.
  - Ordenación por fecha de creación, URL original y estrategia (ascendente/descendente).
  - Copia y apertura de cada URL corta.
  - Estados de carga, vacío y error.

## Stack tecnológico

| Tecnología | Uso |
|---|---|
| Next.js 16 (App Router) | Framework principal |
| React 19 | Componentes de interfaz |
| TypeScript | Tipado estático (strict) |
| Tailwind CSS 4 | Estilos |
| Prisma ORM 7 | Acceso a datos |
| PostgreSQL 16 | Persistencia |
| Node.js `crypto` | Generación de identificadores |

## Requisitos previos

- Node.js 22 o superior (los tests usan `--experimental-strip-types`).
- pnpm (definido en `packageManager`).
- PostgreSQL 16, o Docker para levantar la base de datos incluida.

## Puesta en marcha

1. Instala las dependencias:

   ```bash
   pnpm install
   ```

2. Crea el archivo de entorno a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

   Rellena las variables descritas en la sección [Variables de entorno](#variables-de-entorno).

3. Levanta PostgreSQL con Docker Compose (opcional si ya tienes una instancia):

   ```bash
   docker compose up -d
   ```

4. Genera el cliente de Prisma y aplica las migraciones:

   ```bash
   pnpm db:generate
   pnpm db:migrate
   ```

5. Arranca el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

6. Abre [http://localhost:3000](http://localhost:3000) en el navegador.

Para crear nuevas migraciones durante el desarrollo:

```bash
pnpm prisma migrate dev --name <nombre>
```

## Variables de entorno

Definidas en `.env` (ver `.env.example`):

| Variable | Descripción |
|---|---|
| `DATABASE_URL` | Cadena de conexión PostgreSQL usada por Prisma. |
| `NEXT_PUBLIC_APP_URL` | Origen público usado para construir las URLs cortas en las respuestas. Nunca se infiere de la cabecera `Host`. |
| `POSTGRES_USER` | Usuario de PostgreSQL para Docker Compose. |
| `POSTGRES_PASSWORD` | Contraseña de PostgreSQL para Docker Compose. |
| `POSTGRES_DB` | Nombre de la base de datos para Docker Compose. |
| `POSTGRES_PORT` | Puerto publicado por Docker Compose (por defecto `5432`). |
| `TEST_DATABASE_URL` | Cadena de conexión opcional para pruebas. |

Ejemplo de `DATABASE_URL`:

```text
postgresql://usuario:contrasena@localhost:5432/shorturl?schema=public
```

## Scripts disponibles

| Script | Comando | Descripción |
|---|---|---|
| `pnpm dev` | `next dev` | Servidor de desarrollo. |
| `pnpm build` | `next build` | Compilación de producción. |
| `pnpm start` | `next start` | Servidor de producción. |
| `pnpm lint` | `eslint` | Análisis estático. |
| `pnpm typecheck` | `tsc --noEmit` | Comprobación de tipos. |
| `pnpm test` | `node --experimental-strip-types --test tests/*.test.ts` | Pruebas unitarias y de integración. |
| `pnpm db:generate` | `prisma generate` | Genera el cliente de Prisma. |
| `pnpm db:migrate` | `prisma migrate deploy` | Aplica las migraciones pendientes. |

## Estructura del proyecto

```text
.
├── app/
│   ├── [code]/route.ts        # Resolución y redirección de URLs cortas
│   ├── api/shorten/route.ts   # Endpoint de creación
│   ├── urls/
│   │   ├── page.tsx           # Pantalla de historial
│   │   ├── loading.tsx        # Estado de carga
│   │   └── error.tsx          # Frontera de error recuperable
│   ├── layout.tsx             # Layout y metadatos
│   ├── page.tsx               # Página principal
│   └── globals.css
├── prisma/
│   ├── schema.prisma          # Modelo de datos
│   └── migrations/            # Migraciones SQL
├── src/
│   ├── components/
│   │   ├── CopyShortUrlButton.tsx
│   │   ├── Navigation.tsx
│   │   ├── StrategySelector.tsx
│   │   ├── UrlForm.tsx
│   │   ├── UrlList.tsx
│   │   └── UrlResult.tsx
│   ├── lib/
│   │   ├── prisma.ts          # Cliente Prisma
│   │   ├── public-url.ts      # Origen público de las URLs cortas
│   │   ├── short-url-service.ts
│   │   ├── url-generator.ts   # Generación de identificadores
│   │   ├── url-query.ts       # Filtros, ordenación y paginación
│   │   └── url-validator.ts   # Validación de entrada
│   └── types/url.ts
├── tests/                     # Pruebas con el runner de Node
├── docs/                      # Documentos de diseño
├── docker/                    # Datos de PostgreSQL
├── docker-compose.yml
└── package.json
```

## Cómo funciona

1. El usuario introduce una URL y selecciona una estrategia en `/`.
2. El formulario valida los datos y llama a `POST /api/shorten`.
3. El servicio genera un código de 6 caracteres con la estrategia elegida e intenta persistirlo. Si Prisma detecta una colisión (`P2002`), reintenta hasta 5 veces.
4. La API devuelve la URL corta construida a partir de `NEXT_PUBLIC_APP_URL`.
5. Al visitar `/{code}`, la ruta busca el código y responde con una redirección `302` a la URL original, o `404` si no existe.

## API

### `POST /api/shorten`

Crea una URL corta.

Petición:

```json
{
  "url": "https://www.ejemplo.com/articulo",
  "strategy": "alphanumeric"
}
```

Respuesta `201 Created`:

```json
{
  "originalUrl": "https://www.ejemplo.com/articulo",
  "shortCode": "a8B2xZ",
  "shortUrl": "http://localhost:3000/a8B2xZ",
  "strategy": "alphanumeric"
}
```

Códigos de estado:

| Código | Descripción |
|---|---|
| `201` | URL creada correctamente. |
| `400` | JSON inválido, URL no válida o estrategia desconocida. |
| `409` | No se pudo asignar un código único tras los reintentos. |
| `500` | Error interno de persistencia. |

### `GET /{code}`

Resuelve un código y redirige a la URL original (`302`). Devuelve `404` si el código no existe o no tiene el formato esperado.

### `GET /urls`

Pantalla de historial renderizada en el servidor. Acepta los parámetros de consulta:

| Parámetro | Descripción |
|---|---|
| `page` | Página solicitada (por defecto `1`). |
| `strategy` | `all`, `alphanumeric`, `alphabetic` o `numeric`. |
| `startDate` / `endDate` | Rango de fechas en formato `YYYY-MM-DD`. |
| `originalUrl` | Texto de búsqueda sobre la URL original. |
| `sortBy` | `createdAt`, `originalUrl` o `strategy`. |
| `sortOrder` | `asc` o `desc`. |

## Modelo de datos

```prisma
model ShortUrl {
  id          String   @id @default(cuid())
  originalUrl String
  shortCode   String   @unique
  strategy    String
  createdAt   DateTime @default(now())

  @@map("short_urls")
}
```

`shortCode` es único; la restricción de la base de datos actúa como última garantía frente a colisiones concurrentes.

## Pruebas

Ejecuta la suite con:

```bash
pnpm test
```

Cubre la validación de URLs y estrategias, la generación de códigos, la construcción de filtros/ordenación/paginación y comprobaciones de integración sobre las rutas y componentes de `/urls`.

Comprobaciones recomendadas antes de contribuir:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Seguridad y validaciones

- Se aceptan únicamente URLs con protocolo `http` o `https`.
- Se rechazan campos vacíos, URLs con credenciales embebidas y URLs de más de 2048 caracteres.
- No se realiza ninguna petición HTTP automática a la URL introducida, evitando riesgos de SSRF.
- La estrategia debe pertenecer al conjunto permitido.
- `shortCode` está protegido por una restricción de unicidad.
- El origen público se toma de configuración y no de la cabecera `Host`.
- La limitación de peticiones (rate limiting) descrita en el diseño aún no está implementada.

## Documentación

- [`docs/0001-design.md`](docs/0001-design.md): diseño del acortador de URLs.
- [`docs/0002-urls-list.md`](docs/0002-urls-list.md): diseño del listado y gestión de URLs.
