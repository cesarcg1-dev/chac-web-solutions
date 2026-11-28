# MEJORAS — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Lista de trabajo pendiente

## 1. Uso de este documento

Aquí se registran las mejoras detectadas al revisar la instalación, el código y la documentación. Cada mejora se marca como **Pendiente**, **En revisión** o **Hecha**.

El trabajo avanza primero por las etapas de `Docs/ROADMAP.md`. Ninguna mejora se implementa solo por aparecer en esta lista: hace falta una instrucción clara de César y una prueba al terminar.

Los cambios visuales deben respetar `Docs/ESTILOS.md`. Los cambios de textos o datos deben respetar `Docs/CONTENT.md` y `src/data/studioData.ts`.

## 2. Estado general

Hay siete mejoras registradas: tres hechas y cuatro pendientes. M-01 resolvió el conflicto de dependencias del arranque, M-02 completó la documentación inicial y M-07 publicó los datos reales en el pie de página el 2026-11-27. M-03 a M-06 siguen pendientes; ninguna implica cambiar el sitio sin autorización.

## 3. Lista de mejoras

|ID|Mejora|Prioridad|Estado|
|---|---|---|---|
|M-01|Alinear `esbuild` con Vite 8 para que `npm install` termine sin `ERESOLVE`.|Alta|Hecha|
|M-02|Crear la documentación inicial con la estructura usada en `mi-notion-local`.|Media|Hecha|
|M-03|Definir e implementar el envío real del formulario de cotización; el destino previsto `/api/cotizacion` no existe todavía.|Media|Pendiente|
|M-04|Definir el número oficial de WhatsApp y asignarlo a `whatsappPhoneE164` en `src/data/studioData.ts`.|Media|Pendiente|
|M-05|Decidir si se implementa la capacidad `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` declarada en `metadata.json` o si se retira la declaración; también revisar `express`, `dotenv` y `@google/genai`, declarados pero sin uso en `src/`.|Baja|Pendiente|
|M-06|Sustituir `__dirname` por `import.meta.dirname` en `vite.config.ts` para eliminar el aviso del cargador nativo de Vite 8.|Baja|Pendiente|
|M-07|Crear `Docs/DATOSREALES.md` con los datos reales de contacto y mostrarlos en el pie de página.|Media|Hecha|

## 4. Detalle de las mejoras hechas

### M-01 — Conflicto de dependencias

`npm install` fallaba con `ERESOLVE`: `package.json` pedía `esbuild@^0.25.0` y Vite 8 exige `^0.27.0 || ^0.28.0`. Se cambió una línea a `"esbuild": "^0.28.0"` y se instaló `0.28.2`.

**Prueba:** `npm install` correcto, `npm run lint` sin errores y `npm run build` correcto el 2026-11-27.

### M-02 — Documentación inicial

Se crearon `README.md`, `RUNBOOK.md` y los siete documentos de `Docs/` tomando como plantilla la estructura de `mi-notion-local`. El contenido se adaptó al estado real de este proyecto; no se copiaron textos de PocketBase, BlockNote ni datos de otro negocio.

**Prueba:** revisión de enlaces internos y verificación de que cada documento coincide con el código revisado.

### M-07 — Datos reales en el pie de página

Se adaptó el `DATOSREALES.md` copiado de 16Wood a este proyecto: ahora identifica a Chac Web Solutions y conserva los datos reales de contacto. Se agregó `CONTACT_DETAILS` en `src/data/studioData.ts` y `src/components/Footer.tsx` muestra WhatsApp (`https://wa.me/5281111917150`), correo (`mailto:cesarcg1@gmail.com`) y dirección. El formulario de Contacto no se tocó: `whatsappPhoneE164` sigue vacío y M-04 continúa pendiente.

**Prueba:** `npm run lint` y `npm run build` sin errores; el pie de página muestra los tres datos con sus enlaces. Ver detalle en `Docs/CHANGELOG.md`.

## 5. Detalle de las mejoras pendientes

### M-03 — Envío de cotizaciones

Hoy el formulario valida y muestra un paquete JSON que se puede copiar. No hay servidor, endpoint ni correo configurado. Cualquier implementación futura debe decidir primero el destino real y no simular un envío.

### M-04 — WhatsApp oficial

`CONTACT_INTEGRATION_CONFIG.whatsappPhoneE164` está vacío a propósito. Sin ese valor, la interfaz muestra el borrador y un aviso en lugar de abrir `https://wa.me/...`. No se debe inventar un número para probar.

### M-05 — Capacidad declarada y dependencias sin uso

`metadata.json` declara `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`, pero no hay archivos de servidor ni llamadas a `GEMINI_API_KEY` en `src/`. Lo mismo ocurre con `express`, `dotenv` y `@google/genai`. La decisión pendiente es implementar esa parte o quitar la declaración y las dependencias sobrantes.

### M-06 — Aviso de Vite

Durante `npm run build` aparece un aviso no bloqueante: el `vite.config.ts` usa `__dirname`, algo que el cargador nativo previsto para futuras versiones de Vite no aceptará. La compilación actual termina correctamente.

## 6. Regla de orden

1. La etapa 02 del roadmap quedó completada; la 03 sigue pendiente.
2. Las mejoras M-03 a M-06 no se implementan sin instrucción de César.
3. Cada mejora terminada se marca como **Hecha** aquí y se registra en `Docs/CHANGELOG.md`.
4. Si aparece una mejora nueva, se agrega al final de la tabla con el siguiente número M-08 en adelante.
5. Toda mejora debe terminar con una prueba: `npm run lint`, `npm run build`, una comprobación HTTP o una revisión en el navegador con **Ctrl+F5**.

---

**Documento:** Docs/MEJORAS.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
