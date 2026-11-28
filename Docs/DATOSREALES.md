# DATOS REALES — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Carpeta del código:** `chac-web-solutions/`  
**Ubicación:** `Docs/DATOSREALES.md`  
**Uso:** fuente única de los datos reales de contacto mostrados en el pie de página.

## 1. Contacto

|Dato|Valor|
|---|---|
|Nombre|Cesar Cabrera|
|WhatsApp|811 1917 150|
|Dirección|Emancipacion Proletaria No. 1835|
|Colonia|CROC|
|Ciudad|Monterrey|
|Estado|Nuevo León|
|País|México|
|Correo electrónico (Gmail)|cesarcg1@gmail.com|

El número para el enlace de WhatsApp es `5281111917150`: código de país `52` más los diez dígitos del teléfono, sin espacios ni signo `+`. El mismo número aparece en el proyecto `04-Portafolio ChacDev sin BD`, por lo que no es un dato inventado para este sitio.

## 2. Uso en la página

Los datos se publican en `src/components/Footer.tsx` a través de la exportación `CONTACT_DETAILS` de `src/data/studioData.ts`:

|Elemento del pie|Valor mostrado|Enlace|
|---|---|---|
|WhatsApp|`811 1917 150`|`https://wa.me/5281111917150`|
|Correo|`cesarcg1@gmail.com`|`mailto:cesarcg1@gmail.com`|
|Dirección|`Emancipacion Proletaria No. 1835, Colonia CROC, Monterrey, Nuevo León, México`|Texto, sin enlace|

Este cambio cubre el pie de página. `CONTACT_INTEGRATION_CONFIG.whatsappPhoneE164` sigue vacío y el formulario de `src/components/ContactView.tsx` conserva su aviso actual: activar ese canal es la mejora M-04, que no se tocó aquí.

## 3. Reglas

1. Si un dato de contacto cambia, actualizar primero este archivo y luego `src/data/studioData.ts`.
2. No publicar credenciales, contraseñas ni datos de clientes en este documento.
3. Todo cambio en el pie se comprueba con **Ctrl+F5**, `npm run lint` y `npm run build`, y se registra en `Docs/CHANGELOG.md`.

---

**Documento:** DATOSREALES.md  
**Proyecto:** Chac Web Solutions
