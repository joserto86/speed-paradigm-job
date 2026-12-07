
# DEVELOP — DEVELOPMENT GUIDELINES

## 1. Stack tecnológico

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS cuando esté instalado.
- Node.js.
- Arquitectura modular.

No introduzcas dependencias sin justificación.

## 2. TypeScript

- Mantener strict mode.
- Evitar any.
- Definir interfaces y types cuando corresponda.
- Evitar duplicidad de tipos.
- Tipar correctamente props y respuestas de API.
- Evitar conversiones de tipos inseguras.

## 3. Next.js

- Priorizar Server Components.
- Utilizar Client Components únicamente cuando sea necesario.
- No añadir "use client" globalmente.
- Utilizar correctamente layouts y templates.
- Gestionar loading.tsx y error.tsx cuando corresponda.
- Utilizar Route Handlers para APIs cuando sea apropiado.
- No exponer secretos en el navegador.
- Utilizar correctamente metadata y SEO.

## 4. Arquitectura

- Separar presentación y lógica de negocio.
- Evitar componentes monolíticos.
- Reutilizar componentes existentes.
- Mantener las responsabilidades separadas.
- Evitar dependencias circulares.
- Mantener una estructura coherente con el proyecto.

## 5. Seguridad

- Validar datos de entrada.
- No confiar en datos del cliente.
- No exponer variables de entorno privadas.
- Validar permisos en operaciones sensibles.
- Gestionar correctamente errores.
- Evitar inyección SQL y XSS.

## 6. Calidad

- Código legible.
- Nombres descriptivos.
- Funciones pequeñas cuando sea razonable.
- Evitar duplicación.
- Eliminar código muerto.
- No introducir warnings innecesarios.
- Mantener compatibilidad con el código existente.

## 7. Testing

- Crear tests para nueva lógica de negocio.
- Cubrir casos positivos y negativos.
- Comprobar casos límite.
- No modificar tests existentes para ocultar errores.
- No asumir que una implementación funciona sin verificarla.

## 8. Entrega

Al terminar una tarea, informar:

- Resumen de implementación.
- Archivos creados.
- Archivos modificados.
- Decisiones técnicas.
- Comprobaciones ejecutadas.
- Problemas conocidos.

Estado obligatorio: READY_FOR_REVIEW.

La aprobación corresponde exclusivamente a TESTING.
