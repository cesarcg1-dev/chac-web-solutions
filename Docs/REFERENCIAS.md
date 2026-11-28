# REFERENCIAS — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Inventario de archivos de apoyo y plantillas consultadas

## 1. Plantilla de documentación

Se tomó como referencia la documentación del proyecto **Mi Notion Local**, en:

```text
C:\Users\lench\Desktop\19-NotionLocal\19-NotionLoc\mi-notion-local
```

Documentos consultados:

|Archivo|Qué se tomó|
|---|---|
|`README.md`|Estructura de índice: tabla de documentos, estado general y regla para IA.|
|`RUNBOOK.md`|Operaciones numeradas (`OP-01`, `OP-02`...), validación y resolución de problemas.|
|`Docs/ROADMAP.md`|Etapas numeradas, prioridades, criterios de aceptación y estado por etapa.|
|`Docs/PRD.md`|Separación entre propósito, público, alcance, requisitos, fuera de alcance y criterios.|
|`Docs/ESTILOS.md`|Identidad visual, paleta, tipografía, componentes y restricciones.|
|`Docs/CONTENT.md`|Inventario de textos, metadatos y datos de demostración.|
|`Docs/MEJORAS.md`|Tabla de mejoras con identificador, prioridad y estado.|
|`Docs/CHANGELOG.md`|Formato de entrada con fecha, versión, cambios y pruebas.|
|`Docs/REFERENCIAS.md`|Inventario de apoyos y convención de versiones.|
|`DATOSREALES.md`|Se adaptó el archivo copiado de 16Wood a este proyecto; conserva el teléfono, el correo y la dirección usados en el pie.|

La documentación se adaptó al estado real de este proyecto. No se copiaron nombres, rutas, versiones ni textos de PocketBase, BlockNote u otros proyectos de César.

## 2. Archivos de apoyo del proyecto

|Archivo|Qué contiene|Uso en la documentación|
|---|---|---|
|`package.json`|Scripts, dependencias y versión `0.0.0`.|Fuente de comandos y stack.|
|`package-lock.json`|Bloqueo de dependencias generado con `npm install`.|Instalación repetible; no es documentación.|
|`index.html`|Título, descripción, idioma y cargas de Google Fonts.|Metadatos y tipografías.|
|`vite.config.ts`|Plugins, alias `@`, puerto y copia de imágenes al compilar.|Arranque, compilación y resolución de problemas.|
|`.env.example`|Marcadores de posición de `GEMINI_API_KEY` y `APP_URL`.|Plantilla pública; no contiene secretos.|
|`metadata.json`|Nombre, descripción y capacidad `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API`.|Declaración revisada en M-05.|
|`src/data/studioData.ts`|Servicios, soluciones, proyectos, principios y paletas.|Fuente única del contenido editable.|
|`src/assets/images/`|Seis imágenes locales de portada y proyectos.|Inventario en `Docs/CONTENT.md`.|

## 3. Referencias técnicas

|Tema|Uso en este proyecto|
|---|---|
|Vite 8|Servidor de desarrollo con `--port=3000 --host=0.0.0.0`; si el puerto está ocupado, elige otro.|
|Tailwind CSS 4|Integrado con `@tailwindcss/vite`; los colores se declaran en `@theme` dentro de `src/index.css`.|
|React 19 + TypeScript|Interfaz y verificación de tipos con `tsc --noEmit`.|
|Enrutamiento por hash|`src/App.tsx` lee `window.location.hash` y valida contra `VALID_VIEWS`.|
|`motion/react`|Animaciones de entrada, `whileInView` y hover.|
|Google Fonts|Outfit, DM Sans y JetBrains Mono se cargan en `index.html`.|
|Vite 8 y `esbuild`|Vite 8 pide `esbuild@^0.27 || ^0.28` como par opcional; de ahí el ajuste de `package.json` documentado en M-01.|

Estas referencias se consultaron durante la instalación del 2026-11-27 y están reflejadas en `RUNBOOK.md`.

## 4. Convención de versiones

La documentación usa **versión 1.0.0** como versión del conjunto documental. `package.json` declara `0.0.0` como versión del paquete npm. No son la misma cifra y no deben confundirse.

## 5. Archivos que no deben considerarse documentación

- `node_modules/`: dependencias instaladas.
- `dist/`: resultado de `npm run build`.
- `package-lock.json`: bloqueo de dependencias, no documento.
- `.env*` (excepto `.env.example`): configuración local, no se versiona.
- `src/assets/`: imágenes del sitio, inventariadas en `Docs/CONTENT.md` pero no son documentos.
- `.git/`: historial del repositorio.

---

**Documento:** Docs/REFERENCIAS.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
