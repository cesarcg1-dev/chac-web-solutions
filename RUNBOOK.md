# RUNBOOK — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Carpeta del código:** `chac-web-solutions/`  
**Versión:** 1.0.0  
**Tipo:** Procedimientos operativos

Este documento reúne los comandos y pasos reales de este proyecto. Para qué se construye y en qué estado está, ver `README.md` en la raíz.

## 1. Índice

- [Operaciones](#2-operaciones)
- [Validación](#3-validación)
- [Resolución de problemas](#4-resolución-de-problemas)
- [Arrancar y detener el servidor](#5-arrancar-y-detener-el-servidor)
- [Datos y credenciales](#6-datos-y-credenciales)

## 2. Operaciones

Todos los comandos se ejecutan dentro de `chac-web-solutions/`.

|ID|Operación|Comando o acción|
|---|---|---|
|OP-01|Requisitos|Node y npm instalados. En esta sesión: Node `v24.20.0`, npm `11.19.0`.|
|OP-02|Instalar dependencias|`npm install`. Genera `package-lock.json`; no usar `--no-package-lock`.|
|OP-03|Arrancar en desarrollo|`npm run dev`. El script pide el puerto 3000; si está ocupado, Vite usa el 3001.|
|OP-04|Compilar|`npm run build`. Crea `dist/` y copia `src/assets/` en `dist/src/assets/`.|
|OP-05|Verificar tipos|`npm run lint` (ejecuta `tsc --noEmit`).|
|OP-06|Ver la compilación|`npm run preview` sobre el resultado de OP-04.|
|OP-07|Comprobar respuesta HTTP|Abrir `http://localhost:3001/` y confirmar HTTP 200 con el título de Chac Web Solutions.|
|OP-08|Recorrer las vistas|En el navegador, probar `#inicio`, `#servicios`, `#soluciones`, `#proyectos`, `#nosotros` y `#contacto`.|
|OP-09|Probar un proyecto|Abrir `#proyectos`, elegir uno y alternar entre «Maqueta interactiva» y «Presentación visual». `Escape` cierra la ventana.|
|OP-10|Probar el formulario|En `#contacto`, llenar los seis campos y pulsar «Preparar solicitud». Debe mostrar el paquete validado y permitir copiarlo.|
|OP-11|Probar WhatsApp|En `#contacto`, pulsar «Iniciar conversación por WhatsApp». Con el número sin configurar debe aparecer el aviso y el botón «Copiar mensaje».|
|OP-12|Probar el Brand Kit|Abrir «Ver variantes de logotipo» desde `#nosotros` o el pie de página; cambiar de superficie y copiar un SVG o un color.|
|OP-13|Detener el servidor|Pulsar `Ctrl+C` en la terminal donde se inició, o detener el proceso que escucha el puerto indicado en OP-03.|

La URL real de esta sesión es `http://localhost:3001/`. El puerto 3000 pertenece a otra aplicación; no detener ese proceso por error.

## 3. Validación

Después de cualquier cambio:

1. Ejecutar `npm run lint` y `npm run build`; ambos deben terminar sin errores.
2. Si el cambio afecta al servidor, repetir OP-03 y comprobar OP-07.
3. Recorrer la vista afectada con OP-08, OP-09, OP-10, OP-11 u OP-12 según corresponda.
4. Si el cambio es visual, recargar con **Ctrl+F5** para evitar caché.
5. Revisar la consola del navegador: no deben aparecer errores de JavaScript ni peticiones fallidas.
6. Registrar fecha, cambio y prueba en `Docs/CHANGELOG.md`.
7. Si el cambio afecta una etapa, actualizar `Docs/ROADMAP.md` y `Docs/MEJORAS.md`.

## 4. Resolución de problemas

|Síntoma|Acción|
|---|---|
|`npm install` falla con `ERESOLVE` y `esbuild@0.25`|`package.json` debe declarar `esbuild@^0.28.0` para coincidir con Vite 8. Ver M-01 en `Docs/MEJORAS.md`.|
|Vite informa «Port 3000 is in use»|Es esperado en esta máquina: la app usa el 3001. No detener la otra aplicación.|
|El navegador muestra una versión antigua|Recargar con **Ctrl+F5**. Si el cambio fue en `vite.config.ts`, reiniciar `npm run dev`.|
|Una imagen del portafolio no aparece|Las tarjetas tienen un degradado de respaldo; revisar que `src/assets/images/` esté presente y que la ruta empiece con `/src/assets/images/`.|
|Aviso de `__dirname` durante `npm run build`|Es una advertencia de Vite 8 sobre el cargador nativo de configuración; la compilación termina correctamente. Registrado como M-06.|
|El formulario no envía la solicitud|Es el estado actual: solo valida y prepara un resumen. No existe `/api/cotizacion` implementado. Ver M-03.|
|WhatsApp no abre el enlace|`whatsappPhoneE164` está vacío a propósito. Copiar el borrador o configurar el número oficial. Ver M-04.|
|`npm run dev` no refresca al guardar|Si `DISABLE_HMR=true`, `vite.config.ts` desactiva HMR y la observación de archivos. Revisar la variable de entorno.|

## 5. Arrancar y detener el servidor

### Arrancar

```powershell
npm install
npm run dev
```

Abrir la URL que indique Vite. En esta sesión fue `http://localhost:3001/`. Para comprobar sin navegador:

```powershell
(Invoke-WebRequest -Uri http://localhost:3001 -UseBasicParsing).StatusCode
```

Debe devolver `200`.

### Detener

1. Si la terminal sigue abierta, pulsar **Ctrl+C**.
2. Si no, buscar el proceso por el puerto que indique Vite y detener solo ese proceso:

```powershell
Get-NetTCPConnection -LocalPort 3001 -State Listen |
  Select-Object -ExpandProperty OwningProcess -Unique |
  ForEach-Object { Stop-Process -Id $_ -Force }
```

3. Verificar que ya no haya escucha:

```powershell
Get-NetTCPConnection -LocalPort 3001 -State Listen
```

No debe devolver filas. Repetir el procedimiento con el puerto 3000 solo si se confirmó que pertenece a este proyecto.

## 6. Datos y credenciales

- No hay base de datos ni servicios externos en el código actual.
- `.env.example` contiene marcadores de posición para `GEMINI_API_KEY` y `APP_URL`; no contiene valores reales y no se copió a `.env`.
- No hay números de teléfono ni correos de contacto en `src/`; están pendientes de decisión (`CONTACT_INTEGRATION_CONFIG` en `src/data/studioData.ts`).
- Los cinco proyectos están marcados como `Demostrativo` y sus imágenes son archivos locales.
- No escribir credenciales en los documentos ni en el repositorio.

---

**Documento:** RUNBOOK.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
