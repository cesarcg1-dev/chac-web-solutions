# ROADMAP — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Estado general:** Etapas 01 y 02 completadas; etapa 03 pendiente a la espera de una instrucción clara; etapa 04 abierta solo para mejoras registradas

## 1. Objetivo

Tener un sitio comercial claro y ordenado que presente los servicios de Chac Web Solutions, explique soluciones para necesidades concretas, muestre proyectos demostrativos interactivos y ofrezca una vía de contacto preparada para integración real.

## 2. Criterios de desarrollo

1. **Estado real primero:** los documentos describen el código existente, no funcionalidades planeadas.
2. **Sin datos inventados:** no se publican teléfonos, correos ni cifras comerciales que no estén en el código.
3. **Sin backend por ahora:** las maquetas y el formulario funcionan en el navegador hasta que se decida lo contrario.
4. **Proyectos demostrativos:** los cinco ejemplos se identifican como `Demostrativo` y no se presentan como clientes reales.
5. **Validación por etapas:** no avanzar sin comprobar el resultado de la anterior.
6. **Documentación alineada:** cada cambio relevante se registra en `Docs/CHANGELOG.md`.

## 3. Roadmap general

|Etapa|Nombre|Prioridad|Estado|
|---|---|---|---|
|01|Estabilización y arranque|Alta|Completada|
|02|Documentación inicial|Media|Completada|
|03|Contacto y datos reales|Media|Pendiente|
|04|Mejoras posteriores|Baja|Pendiente|

## 4. Desarrollo por etapas

### ETAPA 01 — Estabilización y arranque

**Objetivo:** dejar el proyecto listo para iniciar en local.

Actividades:

- Verificar Node.js y npm (`v24.20.0` y `11.19.0` en esta sesión).
- Instalar dependencias con `npm install`.
- Alinear `esbuild` con Vite 8 en `package.json` para resolver el conflicto `ERESOLVE`.
- Ejecutar `npm run lint` y `npm run build`.
- Confirmar que `npm run dev` responda HTTP 200.

**Criterio de aceptación:** instalación, verificación de tipos y compilación sin errores; servidor accesible en la URL que indique Vite.

**Estado:** completada el 2026-11-27. `npm install` terminó correctamente, `npm run lint` y `npm run build` no dieron errores y `http://localhost:3001/` devolvió HTTP 200 con el título esperado. El puerto 3000 estaba ocupado por otra aplicación.

### ETAPA 02 — Documentación inicial

**Objetivo:** dejar documentación equivalente a la usada en otros proyectos de César.

Actividades:

- Revisar la documentación de referencia de `mi-notion-local`.
- Crear `README.md` como índice y `RUNBOOK.md` con procedimientos reales.
- Crear los siete documentos de `Docs/`.
- Registrar las mejoras detectadas en `Docs/MEJORAS.md`.
- Registrar la primera entrada de `Docs/CHANGELOG.md`.

**Criterio de aceptación:** todos los enlaces entre documentos existen y los documentos describen solo el estado real del código.

**Estado:** completada el 2026-11-27 con la creación de esta documentación.

### ETAPA 03 — Contacto y datos reales

**Objetivo:** convertir la interfaz de contacto preparada en un canal que realmente envíe solicitudes.

Actividades pendientes:

- Definir el número oficial de WhatsApp y asignarlo a `whatsappPhoneE164` en `src/data/studioData.ts`.
- Decidir e implementar el envío del formulario; el código ya muestra `/api/cotizacion` como destino previsto, pero no existe ese endpoint.
- Incorporar datos comerciales reales solo si César los proporciona; mientras tanto se mantiene `CONTACT_INTEGRATION_CONFIG` sin valores ficticios.

**Criterio de aceptación:** una solicitud de prueba llega al destino elegido, el enlace de WhatsApp abre el número oficial y no queda ningún dato inventado en el repositorio.

**Estado:** pendiente. No se implementa sin una instrucción clara de César.

### ETAPA 04 — Mejoras posteriores

**Objetivo:** atender solo mejoras registradas y priorizadas.

Las mejoras actuales son M-01 a M-06 en `Docs/MEJORAS.md`. M-01 y M-02 están hechas; M-03 a M-06 siguen pendientes. Ninguna se implementa sin instrucción explícita.

**Estado:** pendiente.

## 5. Reglas para avanzar

- Avanzar primero por las etapas de este ROADMAP, en orden.
- Cada etapa debe revisarse antes de comenzar la siguiente.
- Las mejoras nuevas deben registrarse en `Docs/MEJORAS.md` antes de implementarse.
- No modificar funcionalidades aprobadas sin autorización.
- No agregar backend, credenciales ni datos de contacto inventados.
- Las tareas completadas deben marcarse aquí y en `Docs/CHANGELOG.md`.

---

**Documento:** Docs/ROADMAP.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
