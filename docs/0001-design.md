
# Documento de diseño: Acortador de URLs con Next.js

## 1. Descripción general

El proyecto consiste en desarrollar una aplicación web sencilla utilizando **Next.js**, que permita a los usuarios acortar URLs mediante diferentes estrategias de generación de identificadores.

La aplicación permitirá:

1. Introducir una URL que se desea acortar.
2. Seleccionar una estrategia de generación.
3. Generar una URL corta.
4. Visualizar el resultado.
5. Copiar la URL corta para compartirla.
6. Redirigir al usuario a la URL original cuando acceda al enlace corto.

El objetivo es mantener una arquitectura sencilla, aprovechando las funcionalidades y la estructura que proporciona Next.js.

## 2. Tecnologías propuestas

| Tecnología | Utilización |
|---|---|
| Next.js | Framework principal |
| React | Construcción de componentes |
| TypeScript | Tipado estático |
| Tailwind CSS | Estilos de la interfaz |
| Next.js Route Handlers | API para gestionar las URLs |
| Prisma ORM | Acceso a datos |
| PostgreSQL | Persistencia de información |

Se propone utilizar **Next.js con App Router y TypeScript**.

PostgreSQL permitirá mantener una infraestructura sencilla durante el desarrollo inicial.

## 3. Estrategias de generación de URLs

La funcionalidad principal consistirá en generar identificadores únicos para las URLs originales mediante tres estrategias diferentes.

### 3.1. Estrategia alfanumérica

Genera identificadores combinando letras mayúsculas, letras minúsculas y números.

**Alfabeto utilizado:**

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
0123456789
```

Ejemplos:

```text
a8B2xZ
K9mP3q
7dF2aL
```

Características:

- Utiliza 62 caracteres diferentes.
- Ofrece una gran cantidad de combinaciones.
- Permite generar identificadores relativamente cortos.
- Es la estrategia recomendada por defecto.

### 3.2. Estrategia alfabética

Genera identificadores utilizando exclusivamente letras del alfabeto.

**Alfabeto utilizado:**

```text
ABCDEFGHIJKLMNOPQRSTUVWXYZ
abcdefghijklmnopqrstuvwxyz
```

Ejemplos:

```text
aBcDeF
XyZaBc
mNpQrS
```

Características:

- Utiliza 52 caracteres diferentes.
- No contiene números.
- Es una alternativa sencilla y fácil de identificar visualmente.
- Ofrece menos combinaciones que la estrategia alfanumérica.

### 3.3. Estrategia numérica

Genera identificadores utilizando exclusivamente números.

**Alfabeto utilizado:**

```text
0123456789
```

Ejemplos:

```text
834729
102938
572610
```

Características:

- Utiliza 10 caracteres diferentes.
- Genera identificadores fáciles de introducir manualmente.
- Requiere mayor longitud para conseguir el mismo número de combinaciones que las otras estrategias.

### 3.4. Comparativa de estrategias

| Característica | Alfanumérica | Alfabética | Numérica |
|---|---:|---:|---:|
| Caracteres disponibles | 62 | 52 | 10 |
| Letras | Sí | Sí | No |
| Números | Sí | No | Sí |
| Longitud inicial propuesta | 6 | 6 | 6 |
| Recomendación | Alta | Media | Media |

**Consideración técnica:** La longitud inicial de seis caracteres es una propuesta. El sistema deberá comprobar que cada identificador generado no existe previamente en la base de datos. En caso de colisión, deberá generar uno nuevo.

Para generar identificadores aleatorios se recomienda utilizar `crypto.randomInt()` de Node.js.

## 4. Diseño de la interfaz de usuario

La interfaz será sencilla, utilizando los elementos y estilos que proporciona Next.js y Tailwind CSS.

Se propone una única página principal con un formulario centralizado.

### 4.1. Página principal

La página principal estará compuesta por los siguientes elementos:

1. Cabecera con el nombre o logotipo de la aplicación.
2. Título principal: "Acorta tus URLs".
3. Campo de entrada para introducir la URL original.
4. Selector de estrategia de generación.
5. Botón para ejecutar el proceso de acortamiento.
6. Sección para visualizar el resultado.
7. Botón para copiar la URL generada.

### 4.2. Distribución propuesta

```text
+------------------------------------------------+
|                    ShortURL                    |
+------------------------------------------------+
|                                                |
|                 Acorta tus URLs                |
|                                                |
|     Transforma tus enlaces largos en           |
|     enlaces cortos y fáciles de compartir.     |
|                                                |
|     URL original                               |
|     +--------------------------------------+   |
|     | https://www.ejemplo.com/...           |   |
|     +--------------------------------------+   |
|                                                |
|     Estrategia de generación                   |
|     +--------------------------------------+   |
|     | (x) Alfanumérica                     |   |
|     |     Letras y números                 |   |
|     |                                      |   |
|     | ( ) Alfabética                       |   |
|     |     Solo letras                      |   |
|     |                                      |   |
|     | ( ) Numérica                         |   |
|     |     Solo números                     |   |
|     +--------------------------------------+   |
|                                                |
|              [ Acortar URL ]                   |
|                                                |
|     Resultado                                  |
|     +--------------------------------------+   |
|     | https://short.url/a8B2xZ       [Copiar]|  |
|     +--------------------------------------+   |
|                                                |
+------------------------------------------------+
```

### 4.3. Estados de la interfaz

La interfaz deberá contemplar los siguientes estados:

- **Inicial:** formulario vacío.
- **Validación:** URL incorrecta o campo vacío.
- **Procesando:** generación de la URL corta.
- **Éxito:** visualización de la URL generada.
- **Error:** fallo durante la generación o persistencia.

No será necesario incorporar navegación adicional ni un sistema de autenticación para esta primera versión.

## 5. Arquitectura de la aplicación

Se propone utilizar la arquitectura App Router de Next.js.

La aplicación se dividirá en tres responsabilidades principales:

1. Interfaz de usuario.
2. Lógica de generación de identificadores.
3. Persistencia y redirección de URLs.

### 5.1. Estructura de directorios

```text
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
│   │   ├── [code]/
│   │   │   └── route.ts
│   │   │
│   │   └── api/
│   │       └── shorten/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── UrlForm.tsx
│   │   ├── StrategySelector.tsx
│   │   └── UrlResult.tsx
│   │
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── url-generator.ts
│   │   └── url-validator.ts
│   │
│   └── types/
│       └── url.ts
│
├── package.json
└── tsconfig.json
```

### 5.2. Responsabilidad de los módulos

| Módulo | Responsabilidad |
|---|---|
| `page.tsx` | Página principal |
| `layout.tsx` | Estructura general de la aplicación |
| `UrlForm.tsx` | Formulario de entrada |
| `StrategySelector.tsx` | Selector de estrategias |
| `UrlResult.tsx` | Presentación del resultado |
| `url-generator.ts` | Generación de identificadores |
| `url-validator.ts` | Validación de URLs |
| `prisma.ts` | Conexión con la base de datos |
| `api/shorten/route.ts` | Endpoint de creación |
| `[code]/route.ts` | Resolución y redirección |

## 6. Modelo de datos

Para almacenar las URLs originales y sus correspondientes identificadores se propone una única entidad denominada `ShortUrl`.

### 6.1. Definición del modelo

| Campo | Tipo | Descripción |
|---|---|---|
| id | String | Identificador interno |
| originalUrl | String | URL original |
| shortCode | String | Código generado |
| strategy | String | Estrategia utilizada |
| createdAt | DateTime | Fecha de creación |

### 6.2. Modelo Prisma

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

El campo `shortCode` tendrá una restricción de unicidad para impedir que dos URLs compartan el mismo identificador.

## 7. Diseño de la API

Se propone implementar dos endpoints principales.

### 7.1. Crear una URL corta

**Método:** POST

**Endpoint:** `/api/shorten`

Recibirá la URL original y la estrategia seleccionada.

**Petición:**

```json
{
  "url": "https://www.ejemplo.com/articulo",
  "strategy": "alphanumeric"
}
```

**Respuesta satisfactoria:**

```json
{
  "originalUrl": "https://www.ejemplo.com/articulo",
  "shortCode": "a8B2xZ",
  "shortUrl": "https://short.url/a8B2xZ",
  "strategy": "alphanumeric"
}
```

**Posibles respuestas:**

| Código HTTP | Descripción |
|---|---|
| 201 | URL creada correctamente |
| 400 | Datos incorrectos |
| 409 | Conflicto de identificador |
| 500 | Error interno |

La API deberá encargarse de validar la entrada, generar el identificador, comprobar su disponibilidad y persistir los datos.

### 7.2. Resolver una URL corta

**Método:** GET

**Endpoint:** `/{code}`

Este endpoint será responsable de resolver el identificador y redirigir al usuario a la URL original.

Ejemplo:

```text
GET /a8B2xZ
```

Proceso:

1. Recibir el identificador.
2. Buscar el identificador en la base de datos.
3. Recuperar la URL original.
4. Ejecutar una redirección HTTP 302.
5. Si no existe, devolver un error 404.

Se recomienda utilizar una redirección temporal 302 para evitar que los navegadores almacenen permanentemente el destino.

## 8. Lógica de generación de identificadores

La lógica de generación se centralizará en `url-generator.ts`, evitando duplicar código y facilitando la incorporación de nuevas estrategias en el futuro.

### 8.1. Implementación propuesta

```typescript
import { randomInt } from "node:crypto";

type Strategy = "alphanumeric" | "alphabetic" | "numeric";

const CHARACTERS: Record<Strategy, string> = {
  alphanumeric:
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",

  alphabetic:
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",

  numeric:
    "0123456789",
};

export function generateCode(
  strategy: Strategy,
  length = 6
): string {
  const characters = CHARACTERS[strategy];

  if (!characters) {
    throw new Error("Invalid generation strategy");
  }

  return Array.from({ length }, () => {
    return characters[randomInt(characters.length)];
  }).join("");
}
```

### 8.2. Control de colisiones

Aunque la generación sea aleatoria, existe la posibilidad de que dos solicitudes produzcan el mismo identificador.

Para evitarlo, se propone implementar el siguiente procedimiento:

```text
1. Generar identificador.
2. Consultar si existe en la base de datos.
3. Si existe, generar otro identificador.
4. Si no existe, guardar la URL.
5. Devolver el resultado.
```

La restricción `@unique` de Prisma será la última garantía de integridad. En producción, el proceso de inserción deberá gestionar también posibles conflictos concurrentes y reintentar la generación.

## 9. Flujo de funcionamiento

El funcionamiento general de la aplicación será el siguiente:

```mermaid
flowchart TD
    A[Usuario accede a la aplicación] --> B[Introduce URL]
    B --> C[Selecciona estrategia]
    C --> D[Pulsa Acortar URL]
    D --> E[Validar URL]
    E --> F{¿URL válida?}
    F -->|No| G[Mostrar error]
    F -->|Sí| H[Generar identificador]
    H --> I{¿Código disponible?}
    I -->|No| H
    I -->|Sí| J[Guardar en base de datos]
    J --> K[Devolver URL corta]
    K --> L[Mostrar resultado]
    L --> M[Copiar URL]
```

**Flujo de redirección:**

```mermaid
flowchart TD
    A[Usuario accede a URL corta] --> B[Recuperar identificador]
    B --> C[Buscar en base de datos]
    C --> D{¿Existe?}
    D -->|Sí| E[Obtener URL original]
    E --> F[Redirección HTTP 302]
    D -->|No| G[Respuesta 404]
```

## 10. Validaciones y consideraciones de seguridad

Para evitar problemas durante el funcionamiento de la aplicación, se tendrán en cuenta las siguientes validaciones:

- Comprobar que la URL introducida no esté vacía.
- Validar que la URL tenga un formato correcto.
- Aceptar únicamente protocolos `http` y `https`.
- Comprobar que la estrategia seleccionada pertenezca a las opciones permitidas.
- Impedir la duplicidad de identificadores.
- Limitar la longitud de las URLs originales.
- Evitar redirecciones hacia destinos no almacenados en la base de datos.
- Incorporar protección frente a solicitudes automatizadas abusivas mediante limitación de peticiones (rate limiting).

No se debe realizar una petición HTTP automática a la URL proporcionada para comprobar su disponibilidad. No es necesaria para acortarla y podría introducir riesgos de SSRF.

## 11. Alcance del proyecto

Para mantener el desarrollo dentro de un alcance reducido, se propone dividir las funcionalidades en dos grupos.

### 11.1. Funcionalidades incluidas en el MVP

- Página principal.
- Introducción de URLs.
- Selección de las tres estrategias.
- Generación de identificadores.
- Comprobación de unicidad.
- Almacenamiento en base de datos.
- Visualización del resultado.
- Copia al portapapeles.
- Redirección mediante URL corta.
- Gestión de errores y validaciones básicas.

### 11.2. Funcionalidades fuera del alcance inicial

- Registro e inicio de sesión.
- Panel de administración.
- Estadísticas de visitas.
- Gestión de URLs creadas.
- Personalización de identificadores.
- Caducidad de URLs.
- Generación de códigos QR.
- API pública para terceros.

Estas funcionalidades podrán incorporarse posteriormente sin necesidad de modificar sustancialmente la arquitectura propuesta.

## 12. Plan de desarrollo

Se propone dividir el trabajo en cinco fases:

| Fase | Tareas |
|---|---|
| 1. Inicialización | Crear proyecto Next.js, configurar TypeScript y Tailwind |
| 2. Interfaz | Crear página principal y componentes |
| 3. Generación | Implementar las tres estrategias y validaciones |
| 4. Persistencia | Configurar Prisma, PostgreSQL y endpoints |
| 5. Integración | Implementar redirecciones y pruebas |

**Estimación orientativa:** entre 2 y 4 jornadas de desarrollo, dependiendo del nivel de pruebas y acabado visual requerido.

## 13. Resultado esperado

Al finalizar el proyecto se dispondrá de una aplicación web ligera basada en Next.js que permitirá acortar URLs mediante tres estrategias de generación diferentes.

La experiencia de usuario se concentrará en una única pantalla, donde el usuario podrá introducir una URL, seleccionar el tipo de identificador que desea utilizar y obtener inmediatamente el enlace corto.

La arquitectura propuesta permitirá mantener separadas la interfaz, la lógica de negocio y la persistencia, facilitando su mantenimiento y evolución.

### Decisión técnica recomendada

**Next.js App Router + TypeScript + Tailwind CSS + Prisma + PostgreSQL.**

Esta combinación permite desarrollar el proyecto sin introducir complejidad arquitectónica innecesaria y deja abierta la posibilidad de migrar posteriormente a PostgreSQL u otra base de datos.
