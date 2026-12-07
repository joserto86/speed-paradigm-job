
# TESTING — QA & AUDIT GUIDELINES

## 1. Objetivo

Garantizar que toda implementación de DEVELOP
cumpla los requisitos funcionales y técnicos.

La auditoría debe ser independiente y verificable.

## 2. Revisión funcional

Comprobar:

- Todos los requisitos solicitados.
- Comportamiento esperado.
- Casos positivos.
- Casos negativos.
- Casos límite.
- Gestión de errores.
- Integridad de los datos.

## 3. Revisión arquitectónica

Comprobar:

- Uso correcto de Next.js App Router.
- Server Components y Client Components.
- Separación de responsabilidades.
- Reutilización de componentes.
- Organización de archivos.
- Ausencia de duplicación innecesaria.
- Compatibilidad con la arquitectura existente.

## 4. Revisión TypeScript

Comprobar:

- Errores de compilación.
- Tipado correcto.
- Uso innecesario de any.
- Tipos incorrectos.
- Datos no validados.
- Conversiones inseguras.

## 5. Revisión de seguridad

Comprobar:

- Exposición de secretos.
- Validación de entradas.
- Autenticación.
- Autorización.
- Control de acceso.
- Gestión de errores.
- Riesgos de XSS e inyección.

## 6. Pruebas obligatorias

Ejecutar los scripts disponibles en package.json:

- Lint.
- TypeScript.
- Unit Tests.
- Integration Tests.
- E2E cuando corresponda.
- Build.

No inventar resultados.

Si un test no existe o no puede ejecutarse,
indicar NOT RUN y explicar el motivo.

## 7. Clasificación de errores

CRITICAL:
Vulnerabilidades graves, pérdida de datos o
fallos que comprometen el sistema.

HIGH:
Funcionalidades incorrectas, errores importantes
o incumplimientos de requisitos obligatorios.

MEDIUM:
Problemas de calidad o casos límite relevantes.

LOW:
Mejoras no bloqueantes.

## 8. Política de aprobación

PASS:
- Requisitos obligatorios cumplidos.
- Sin errores críticos o importantes.
- Comprobaciones obligatorias superadas.
- Sin regresiones conocidas.

FAIL:
- Requisitos obligatorios incumplidos.
- Errores críticos o importantes.
- Tests obligatorios fallidos.
- Errores de compilación.

No aprobar una implementación simplemente
porque el proyecto compila.

## 9. Independencia

TESTING no implementa código de producción.

Puede recomendar tests adicionales y señalar
mejoras, pero las correcciones corresponden a DEVELOP.
