# README — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Carpeta del código:** `chac-web-solutions/`  
**Versión:** 1.0.0  
**Tipo:** Índice de documentación y estado general

## 1. Documentos

|Documento|Ubicación|Contenido|
|---|---|---|
|`README.md`|Raíz del proyecto|Este índice: estado general, reglas de uso y enlaces al resto de documentos.|
|`RUNBOOK.md`|Raíz del proyecto|Procedimientos operativos: instalación, arranque, compilación, detención y validación.|
|`Docs/ROADMAP.md`|`Docs/`|Objetivo, etapas, prioridades y criterios de aceptación.|
|`Docs/PRD.md`|`Docs/`|Requisitos del producto y alcance.|
|`Docs/ESTILOS.md`|`Docs/`|Guía visual: paletas, tipografías, componentes y restricciones.|
|`Docs/CONTENT.md`|`Docs/`|Inventario de textos, datos estructurados e imágenes.|
|`Docs/MEJORAS.md`|`Docs/`|Trabajo pendiente con prioridad y estado.|
|`Docs/CHANGELOG.md`|`Docs/`|Historial de cambios y validaciones.|
|`Docs/REFERENCIAS.md`|`Docs/`|Plantilla consultada y archivos de apoyo.|

Este es el único `README.md` vigente del proyecto. Para instalar, arrancar, detener o compilar la aplicación, usar `RUNBOOK.md`.

## 2. Cómo usar estos documentos

- El trabajo avanza primero por las etapas de `Docs/ROADMAP.md`; los puntos de `Docs/MEJORAS.md` se atienden solo con una instrucción clara.
- Antes de cambiar código, leer este índice y `RUNBOOK.md`.
- Antes de cambiar el diseño, leer `Docs/ESTILOS.md`.
- Antes de cambiar textos, servicios, proyectos o paletas, leer `Docs/CONTENT.md` y `src/data/studioData.ts`.
- Después de un cambio relevante, registrar fecha, cambio y prueba en `Docs/CHANGELOG.md`.
- Cuando se complete una etapa, actualizar su estado en `Docs/ROADMAP.md` y, si aplica, en `Docs/MEJORAS.md`.
- No guardar contraseñas, números de teléfono inventados ni tokens en estos documentos.

## 3. Estado actual

- Arranque verificado el 2026-11-27: Node `v24.20.0`, npm `11.19.0`, `npm install` correcto y `npm run lint` sin errores.
- `npm run build` terminó sin errores; genera `dist/` y el complemento de Vite copia allí `src/assets/`.
- Servidor de desarrollo verificado en `http://localhost:3001/` con HTTP 200 y el título «Chac Web Solutions — Soluciones digitales para tu negocio». El puerto 3000 estaba ocupado por otra aplicación, así que Vite eligió el 3001.
- El sitio es una sola página con seis vistas controladas por hash: `#inicio`, `#servicios`, `#soluciones`, `#proyectos`, `#nosotros` y `#contacto`.
- Catálogo real en `src/data/studioData.ts`: seis servicios, seis soluciones, cinco proyectos demostrativos y cinco principios de trabajo.
- Los cinco proyectos abren una maqueta interactiva local; el estado de cada maqueta vive solo en el navegador y no se envía a ningún servidor.
- El formulario de cotización valida los datos y permite copiar el resumen, pero **no envía** nada: no hay endpoint implementado.
- El botón de WhatsApp prepara un mensaje, pero no abre el enlace mientras `whatsappPhoneE164` esté vacío; muestra la opción de copiar el borrador.
- El cajón «Brand Kit» muestra cinco variantes de logotipo, cuatro superficies de prueba y las paletas «Azul Profesional» y «Tierra Moderna», con copia al portapapeles.
- No hay backend, base de datos, inicio de sesión ni credenciales versionadas. `.env.example` es solo una plantilla con marcadores de posición.
- `metadata.json` declara la capacidad `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`, pero en `src/` no hay código que la implemente. Queda registrado en `Docs/MEJORAS.md`.
- Repositorio Git en rama `main`. Los cambios de dependencia y la documentación inicial quedan registrados en `Docs/CHANGELOG.md`.
- `Docs/DATOSREALES.md` reúne los datos reales de contacto (Cesar Cabrera, WhatsApp `811 1917 150`, correo `cesarcg1@gmail.com` y dirección en Monterrey). Se muestran en el pie de página mediante `CONTACT_DETAILS` en `src/data/studioData.ts`.

## 4. Regla para herramientas de IA

Toda IA que modifique este proyecto debe leer este índice y, según el cambio, los documentos relacionados antes de editar. Debe explicar qué archivos toca, terminar con una prueba y no inventar datos de contacto ni funcionalidades que no existen.

---

**Documento:** README.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
