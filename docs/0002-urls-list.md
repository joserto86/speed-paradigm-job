# Documento de diseño: Listado y gestión de URLs acortadas

**Proyecto:** URL Shortener\
**Tecnologías:** Next.js App Router, React, TypeScript, Tailwind CSS,
Prisma y SQLite\
**Tipo de documento:** Ampliación del diseño inicial

## 1. Descripción general

Se incorporará una pantalla independiente para consultar las URLs
acortadas almacenadas en la aplicación. El usuario podrá paginar los
resultados, aplicar filtros combinables y ordenar el listado.

La aplicación dispondrá de dos pantallas principales:

1.  **Página principal (`/`):** permite introducir una URL y generar su
    correspondiente URL corta.
2.  **Listado de URLs (`/urls`):** permite consultar las URLs generadas,
    aplicar filtros, ordenar los resultados y navegar entre páginas.

El listado mostrará **10 resultados por página**.

### 1.1. Funcionalidades principales

-   Consultar las URLs acortadas existentes.
-   Mostrar 10 resultados por página.
-   Navegar entre las diferentes páginas.
-   Filtrar por estrategia de generación.
-   Filtrar por fecha de creación.
-   Buscar por URL original.
-   Combinar diferentes filtros.
-   Limpiar los filtros aplicados.
-   Ordenar por fecha de creación, URL original y estrategia.
-   Copiar la URL corta al portapapeles.
-   Abrir la URL corta para comprobar su redirección.

## 2. Navegación entre pantallas

Se mantendrá la página principal existente y se añadirá una nueva ruta
para consultar el listado.

  Pantalla           Ruta      Descripción
  ------------------ --------- ------------------------------
  Página principal   `/`       Formulario para acortar URLs
  Listado de URLs    `/urls`   Consulta de URLs generadas

Se incorporará una navegación compartida en la cabecera de la aplicación
con dos enlaces:

-   **Inicio:** permite volver a la pantalla principal.
-   **URLs generadas:** permite acceder al listado.

La navegación estará disponible en ambas pantallas. Se recomienda
utilizar el componente `Link` de Next.js.

## 3. Diseño de la pantalla de listado

La pantalla estará compuesta por:

1.  Título y descripción.
2.  Panel de filtros.
3.  Tabla de resultados.
4.  Controles de paginación.

### 3.1. Distribución propuesta

``` text
+------------------------------------------------------------------+
| ShortURL                              Inicio | URLs generadas    |
+------------------------------------------------------------------+
|                                                                  |
|  URLs generadas                                                  |
|  Consulta las URLs que has acortado.                             |
|                                                                  |
|  FILTROS                                                         |
|  +------------------------------------------------------------+  |
|  | Estrategia       | Fecha desde | Fecha hasta               |  |
|  | [Todas       v]  | [         ] | [         ]               |  |
|  |                                                            |  |
|  | URL original                                                  |
|  | [Buscar por URL original.................................]  |
|  |                                                            |  |
|  | [Aplicar filtros] [Limpiar filtros]                       |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  RESULTADOS                                                      |
|  +------------------------------------------------------------+  |
|  | URL ORIGINAL | URL CORTA | ESTRATEGIA | FECHA | ACCIONES    |  |
|  +------------------------------------------------------------+  |
|  | ejemplo.com  | short/a1B2 | Alfanum.  | fecha | Copiar      |  |
|  | ejemplo.org  | short/1234 | Numérica  | fecha | Copiar      |  |
|  | ejemplo.net  | short/AbCd | Alfabética| fecha | Copiar      |  |
|  | ...                                                        |  |
|  +------------------------------------------------------------+  |
|                                                                  |
|  Mostrando 1-10 de 35 resultados                                 |
|               [Anterior] 1  2  3  4 [Siguiente]                  |
+------------------------------------------------------------------+
```

### 3.2. Columnas de la tabla

  Columna             Descripción
  ------------------- -----------------------------------------------
  URL original        Dirección original introducida por el usuario
  URL corta           Enlace generado
  Estrategia          Método de generación utilizado
  Fecha de creación   Fecha y hora de generación
  Acciones            Copiar y abrir la URL corta

Las URLs largas deberán truncarse visualmente cuando superen el espacio
disponible, manteniendo el valor completo accesible mediante un tooltip
o una interacción equivalente.

Cada registro tendrá las siguientes acciones:

-   **Copiar URL corta:** copia el enlace al portapapeles mediante
    `navigator.clipboard.writeText()`.
-   **Abrir URL corta:** permite acceder al enlace generado y comprobar
    la redirección.

## 4. Sistema de filtros

El listado incorporará un panel de filtros. Todos los filtros podrán
combinarse entre sí.

### 4.1. Filtro por estrategia

Permitirá seleccionar una de las tres estrategias existentes.

  Valor interno    Etiqueta
  ---------------- --------------
  `all`            Todas
  `alphanumeric`   Alfanumérica
  `alphabetic`     Alfabética
  `numeric`        Numérica

El valor inicial será `all`, mostrando resultados independientemente de
la estrategia utilizada.

### 4.2. Limpiar filtros

Se incorporará un botón **Limpiar filtros**. Al pulsarlo:

-   Se restablecerá la estrategia a `Todas`.
-   Se volverá a la primera página.
-   Se recuperará el listado sin filtros.

## 5. Ordenación de resultados

La ordenación se realizará mediante los encabezados de las columnas de
la tabla.

  Campo               Ordenación disponible
  ------------------- --------------------------
  Fecha de creación   Ascendente / Descendente
  URL original        Ascendente / Descendente
  Estrategia          Ascendente / Descendente

El orden inicial será por fecha de creación descendente, mostrando
primero las URLs más recientes.

Al pulsar sobre un encabezado ordenable se aplicará ese criterio. Al
volver a pulsar sobre el mismo encabezado se invertirá el sentido.

Comportamiento:

-   Solo existirá un criterio principal de ordenación activo.
-   El orden inicial será `createdAt DESC`.
-   La ordenación se realizará en el servidor.
-   Los cambios de ordenación volverán a la primera página.
-   Se utilizará un criterio secundario estable, como `id`, para evitar
    resultados inconsistentes cuando varios registros tengan el mismo
    valor.

## 6. Paginación

El listado implementará paginación en el servidor para evitar cargar
todos los registros simultáneamente.

### 6.1. Configuración

  Parámetro               Valor
  ----------------------- ----------------------
  Resultados por página   10
  Página inicial          1
  Navegación              Anterior / Siguiente
  Selección de página     Disponible
  Tipo de paginación      Server-side

El número de resultados por página será fijo en esta primera versión.

### 6.2. Controles

Se incorporarán:

-   Botón Anterior.
-   Números de página.
-   Botón Siguiente.

Los botones deberán deshabilitarse cuando no exista una página anterior
o siguiente.

Ejemplo con 35 resultados:

``` text
Mostrando 1-10 de 35 resultados
[Anterior] [1] [2] [3] [4] [Siguiente]
```

En la segunda página:

``` text
Mostrando 11-20 de 35 resultados
[Anterior] [1] [2] [3] [4] [Siguiente]
```

En la última página:

``` text
Mostrando 31-35 de 35 resultados
[Anterior] [1] [2] [3] [4] [Siguiente]
```

### 6.3. Comportamiento

-   La paginación respetará los filtros y la ordenación activos.
-   Al modificar cualquier filtro u ordenación, se volverá a la primera
    página.
-   Si la página solicitada deja de existir después de aplicar filtros,
    se mostrará la primera página válida.
-   El recuento total se calculará después de aplicar los filtros.

### 6.4. Cálculo de páginas

``` typescript
const totalPages = Math.ceil(totalResults / pageSize);
const skip = (page - 1) * pageSize;
```

Donde:

-   `totalResults`: número total de resultados después de aplicar los
    filtros.
-   `pageSize`: número de resultados por página, fijado en 10.
-   `page`: página solicitada.

La consulta a la base de datos utilizará `skip` y `take` de Prisma.

## 7. Arquitectura y estructura de directorios

La nueva funcionalidad se integrará en la arquitectura existente sin
modificar las responsabilidades de los módulos actuales.

### 7.1. Estructura propuesta

``` text
url-shortener/
│
├── prisma/
│   └── schema.prisma
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   │
│   │   ├── urls/
│   │   │   └── page.tsx
│   │   │
│   │   ├── [code]/
│   │   │   └── route.ts
│   │   │
│   │   └── api/
│   │       ├── shorten/
│   │       │   └── route.ts
│   │       │
│   │       └── urls/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── UrlForm.tsx
│   │   ├── StrategySelector.tsx
│   │   ├── UrlResult.tsx
│   │   ├── UrlList.tsx
│   │   ├── UrlFilters.tsx
│   │   └── Pagination.tsx
│   │
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── url-generator.ts
│   │   ├── url-validator.ts
│   │   └── url-query.ts
│   │
│   └── types/
│       └── url.ts
│
├── package.json
└── tsconfig.json
```

### 7.2. Responsabilidad de los módulos

  Módulo                Responsabilidad
  --------------------- ---------------------------------------------------
  `urls/page.tsx`       Página del listado
  `Navigation.tsx`      Navegación entre pantallas
  `UrlList.tsx`         Tabla de resultados
  `UrlFilters.tsx`      Panel de filtros
  `Pagination.tsx`      Controles de paginación
  `api/urls/route.ts`   Consulta de URLs
  `url-query.ts`        Construcción y validación de filtros y ordenación

Se mantendrá `layout.tsx` como estructura compartida para ambas
pantallas.

## 8. Diseño del endpoint de consulta

Se incorporará un endpoint para recuperar las URLs almacenadas.

### 8.1. Consultar URLs

**Método:** `GET`\
**Endpoint:** `/api/urls`

Este endpoint recibirá los parámetros necesarios para realizar las
búsquedas, filtros, ordenaciones y paginación.

### 8.2. Parámetros de consulta

  Parámetro       Tipo     Obligatorio   Descripción
  --------------- -------- ------------- --------------------------
  `page`          Number   No            Página solicitada
  `pageSize`      Number   No            Resultados por página
  `strategy`      String   No            Estrategia de generación
  `startDate`     String   No            Fecha inicial
  `endDate`       String   No            Fecha final
  `originalUrl`   String   No            Texto de búsqueda
  `sortBy`        String   No            Campo de ordenación
  `sortOrder`     String   No            `asc` o `desc`

Valores por defecto:

``` text
page=1
pageSize=10
sortBy=createdAt
sortOrder=desc
```

### 8.3. Ejemplo de petición

``` http
GET /api/urls?page=1&pageSize=10&strategy=alphanumeric&sortBy=createdAt&sortOrder=desc
```

Ejemplo incluyendo todos los filtros:

``` http
GET /api/urls?page=1&pageSize=10&strategy=alphanumeric&sortBy=createdAt&sortOrder=desc
```

### 8.4. Respuesta del endpoint

``` json
{
  "data": [
    {
      "id": "clx123456",
      "originalUrl": "https://www.ejemplo.com/articulo",
      "shortCode": "a8B2xZ",
      "shortUrl": "https://short.url/a8B2xZ",
      "strategy": "alphanumeric",
      "createdAt": "2026-12-07T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "pageSize": 10,
    "totalResults": 35,
    "totalPages": 4,
    "hasPreviousPage": false,
    "hasNextPage": true
  },
  "sorting": {
    "sortBy": "createdAt",
    "sortOrder": "desc"
  }
}
```

### 8.5. Consideraciones de implementación

-   Validar todos los parámetros recibidos.
-   Limitar `pageSize` a 10 en esta primera versión.
-   Validar los campos permitidos para la ordenación.
-   Validar que la dirección de ordenación sea `asc` o `desc`.
-   Aplicar los filtros tanto al recuento como a la consulta de
    resultados.
-   Realizar las consultas directamente sobre la base de datos.
-   Evitar recuperar todos los registros para realizar la paginación en
    memoria.

## 9. Gestión de filtros y consultas con Prisma

La construcción de los filtros se centralizará para evitar duplicar
lógica entre los diferentes componentes.

### 9.1. Ejemplo de construcción de filtros

``` typescript
import { Prisma } from "@prisma/client";

interface UrlFilters {
  strategy?: "alphanumeric" | "alphabetic" | "numeric";
}

export function buildUrlFilters(
  filters: UrlFilters
): Prisma.ShortUrlWhereInput {
  const where: Prisma.ShortUrlWhereInput = {};

  if (filters.strategy) {
    where.strategy = filters.strategy;
  }

  return where;
}
```

La consulta y el recuento se realizarán utilizando el mismo objeto
`where`.

## 10. Gestión del estado de la pantalla

Se utilizarán los parámetros de búsqueda de la URL para mantener el
estado de los filtros, ordenación y paginación.

Ejemplo:

``` text
/urls?page=2&strategy=numeric&sortBy=createdAt&sortOrder=desc
```

Ventajas:

-   Permite compartir enlaces con filtros aplicados.
-   Permite recargar la pantalla sin perder los criterios de búsqueda.
-   Facilita la navegación entre páginas.
-   Permite utilizar los botones Atrás y Adelante del navegador.

Se recomienda utilizar los mecanismos de navegación de Next.js App
Router, como `useSearchParams`, `useRouter` y `usePathname`.

## 11. Estados de la interfaz

La pantalla del listado deberá contemplar los siguientes estados:

### 11.1. Carga

Mientras se recuperan los resultados, se mostrará un indicador de carga
o una representación tipo skeleton de la tabla.

### 11.2. Resultados disponibles

Se mostrará la tabla con los registros y los controles de paginación
correspondientes.

### 11.3. Sin resultados

Cuando no existan registros, se mostrará un mensaje informativo y un
enlace para crear una URL.

Ejemplo:

``` text
No se han encontrado URLs.

Todavía no existen URLs acortadas o ningún
resultado coincide con los filtros seleccionados.

[Crear una URL]
```

### 11.4. Error

Si se produce un error durante la consulta, se mostrará un mensaje
informativo y una opción para volver a intentar la operación.

### 11.5. Sin coincidencias al aplicar filtros

Si los filtros no devuelven resultados, se indicará que no existen
coincidencias y se ofrecerá la posibilidad de limpiar los filtros.

## 12. Consideraciones de rendimiento

Para garantizar un funcionamiento adecuado:

-   La paginación se realizará en el servidor.
-   Se limitará la consulta a 10 registros por página.
-   Los filtros se aplicarán directamente en la base de datos.
-   La ordenación se realizará mediante Prisma.
-   Se evitará recuperar información innecesaria.
-   Se utilizarán índices cuando el volumen de registros lo justifique.

Se recomienda valorar los siguientes índices:

-   `shortCode`: índice único, ya existente.
-   `strategy`: para facilitar los filtros por estrategia.

No será necesario implementar una solución de caché específica para esta
primera versión.

## 13. Alcance de la funcionalidad

### 13.1. Funcionalidades incluidas

-   Nueva pantalla `/urls`.
-   Navegación entre la pantalla principal y el listado.
-   Consulta de URLs generadas.
-   Tabla de resultados.
-   Paginación de 10 registros.
-   Navegación entre páginas.
-   Filtro por estrategia.
-   Combinación de filtros.
-   Ordenación por fecha de creación.
-   Ordenación por URL original.
-   Ordenación por estrategia.
-   Limpieza de filtros.
-   Copia de URLs cortas.
-   Apertura de URLs cortas.
-   Gestión de estados vacíos, carga y errores.

### 13.2. Funcionalidades fuera del alcance inicial

-   Eliminación de URLs.
-   Edición de URLs originales.
-   Exportación de resultados.
-   Selección personalizada del número de resultados por página.
-   Búsqueda avanzada mediante múltiples campos simultáneos de texto.
-   Estadísticas de visitas.
-   Gestión de usuarios.
-   Autenticación y autorización.

Estas funcionalidades podrán incorporarse posteriormente.

## 14. Plan de desarrollo

Se propone dividir la implementación en cinco fases:

  -----------------------------------------------------------------------
  Fase                                Tareas
  ----------------------------------- -----------------------------------
  1\. Navegación                      Crear ruta `/urls` e incorporar
                                      navegación compartida

  2\. Listado                         Implementar tabla y consulta de
                                      URLs

  3\. Filtros                         Incorporar filtros por estrategia
                                      

  4\. Ordenación y paginación         Implementar ordenación y paginación
                                      de 10 registros

  5\. Integración y pruebas           Verificar navegación, combinaciones
                                      de filtros y estados de interfaz
  -----------------------------------------------------------------------

## 15. Criterios de aceptación

La funcionalidad se considerará terminada cuando se cumplan los
siguientes requisitos:

1.  El usuario puede acceder al listado desde la página principal.
2.  El usuario puede regresar a la página principal desde el listado.
3.  El listado muestra las URLs previamente generadas.
4.  Cada página contiene como máximo 10 registros.
5.  La navegación entre páginas funciona correctamente.
6.  Es posible filtrar por estrategia.
7.  Es posible ordenar por fecha, URL original y estrategia.
8.  La ordenación funciona en ambos sentidos.
9.  Al cambiar los filtros se vuelve a la primera página.
10. La paginación respeta los filtros y la ordenación activos.
11. Es posible copiar una URL corta.
12. Es posible acceder a una URL corta desde el listado.
13. Se muestran mensajes adecuados cuando no existen resultados o se
    produce un error.
14. Los criterios de búsqueda y paginación se conservan al recargar la
    pantalla.

## 16. Resultado esperado

Al finalizar esta ampliación, la aplicación dispondrá de dos pantallas
diferenciadas:

-   Una pantalla principal para generar URLs cortas.
-   Una pantalla secundaria para consultar y organizar las URLs
    generadas.

El listado ofrecerá una experiencia de consulta sencilla, incorporando
paginación de 10 registros, filtros combinables y ordenación por los
campos principales.

La arquitectura seguirá aprovechando Next.js App Router, TypeScript,
Tailwind CSS, Prisma y SQLite, manteniendo la separación entre interfaz,
lógica de negocio y persistencia.

**Decisión técnica recomendada:** implementar el listado mediante
consultas server-side utilizando Prisma, con filtros, ordenación y
paginación gestionados mediante parámetros de búsqueda de Next.js.
