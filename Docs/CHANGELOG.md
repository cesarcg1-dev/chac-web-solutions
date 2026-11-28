# CHANGELOG — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Registro de cambios

## 1. Formato

Cada entrada indica fecha, versión, los cambios realizados y la prueba que los validó.

Cuando un cambio afecte a una etapa del `Docs/ROADMAP.md`, se menciona el número de etapa. Cuando corresponda a una mejora de `Docs/MEJORAS.md`, se menciona su identificador.

## 2. Historial

### 2026-11-27 — 1.0.0

**Cambios**

- Etapa 01 «Estabilización y arranque» completada: verificación de Node `v24.20.0` y npm `11.19.0`, instalación de dependencias y arranque del servidor de desarrollo.
- M-01: `package.json` pasó de `esbuild@^0.25.0` a `esbuild@^0.28.0`. Sin este cambio, `npm install` terminaba con `ERESOLVE` porque Vite 8 pide `^0.27.0 || ^0.28.0`. Se generó `package-lock.json`.
- Etapa 02 «Documentación inicial» completada (M-02): se crearon `README.md`, `RUNBOOK.md` y los siete documentos de `Docs/` usando como plantilla la estructura de `mi-notion-local`.
- Se registraron las mejoras M-01 a M-06 en `Docs/MEJORAS.md`. Quedan pendientes M-03 (envío de cotización), M-04 (número de WhatsApp), M-05 (capacidad Gemini y dependencias sin uso) y M-06 (aviso de `__dirname`).
- M-07: se adaptó `Docs/DATOSREALES.md` a Chac Web Solutions con los datos reales de contacto (Cesar Cabrera, WhatsApp `811 1917 150`, correo `cesarcg1@gmail.com` y dirección en Monterrey) y se publicaron en `src/components/Footer.tsx` mediante `CONTACT_DETAILS` en `src/data/studioData.ts`. El formulario de Contacto no se tocó; M-04 sigue pendiente.
- Se actualizaron `README.md`, `Docs/CONTENT.md` y `Docs/REFERENCIAS.md` para reflejar que ahora existe `Docs/DATOSREALES.md`.

**Pruebas**

- `npm install`: correcto; 180 paquetes agregados y 0 vulnerabilidades informadas por npm.
- `npm run lint`: correcto, sin errores de TypeScript.
- `npm run build`: correcto; 2075 módulos transformados y `dist/` generado. Aparece un aviso no bloqueante sobre `__dirname` en `vite.config.ts` (M-06).
- `npm run dev`: Vite 8.4.0 inició en `http://localhost:3001/` porque el puerto 3000 estaba ocupado por otra aplicación.
- `http://localhost:3001/` → HTTP 200 y título «Chac Web Solutions — Soluciones digitales para tu negocio».
- Revisión de código: seis vistas, seis servicios, seis soluciones, cinco proyectos demostrativos, formulario sin envío real y Brand Kit con cinco variantes de logotipo.
- Revisión de enlaces internos entre `README.md`, `RUNBOOK.md` y los documentos de `Docs/`: todos apuntan a archivos existentes.
- Tras M-07: `npm run lint` y `npm run build` sin errores. En `http://localhost:3001/` el pie muestra `811 1917 150` con enlace `https://wa.me/5281111917150` (`target="_blank"`, `rel="noopener noreferrer"`), `cesarcg1@gmail.com` con `mailto:` y la dirección completa. Consola del navegador sin errores.

**Notas**

- El cambio de `package.json` y el nuevo `package-lock.json` quedan pendientes de confirmarse en Git; el repositorio está en rama `main`.
- No se escribieron credenciales en los documentos; los datos de contacto publicados son los reales, tomados de `Docs/DATOSREALES.md`.
- La documentación describe el estado observado el 2026-11-27; las funcionalidades planeadas se registran como pendientes, no como implementadas.

---

**Documento:** Docs/CHANGELOG.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
