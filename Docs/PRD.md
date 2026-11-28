# PRD — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Documento de requisitos del producto

## 1. Propósito

Este documento define qué hace hoy el sitio y qué queda fuera de alcance. Es una herramienta de trabajo, no una promesa comercial: solo se registra como implementado lo que se puede verificar en el código.

## 2. Objetivo del negocio

Presentar a Chac Web Solutions ante negocios que buscan desarrollar o mejorar su presencia digital, explicar seis capacidades de servicio y seis soluciones, mostrar ejemplos interactivos de lo que puede construir y facilitar el primer contacto.

## 3. Público objetivo

- Pequeños negocios y comercios establecidos.
- Talleres, distribuidores y negocios industriales.
- Empresas de servicios que quieran profesionalizar su presencia u ordenar su operación.

## 4. Alcance actual

Lo que ya está implementado y verificado:

- Una sola página con seis vistas: Inicio, Servicios, Soluciones, Proyectos, Nosotros y Contacto.
- Navegación por hash, con enlaces en la cabecera, el pie de página y el menú móvil.
- Portada con imagen local, degradado de respaldo y tres pestañas de interfaces de ejemplo.
- Catálogo de seis servicios con una ilustración por servicio y acceso rápido a contacto con el servicio preseleccionado.
- Seis soluciones redactadas desde necesidades del negocio, cada una enlazada a un servicio.
- Cinco proyectos demostrativos con filtro por categoría y maqueta interactiva por proyecto.
- Ventana de detalle de proyecto con pestañas «Maqueta interactiva» y «Presentación visual».
- Formulario de cotización con validación local, resumen listo para integración y copia al portapapeles.
- Borrador de WhatsApp con opción de copia cuando no hay número configurado.
- Cajón «Brand Kit» con cinco variantes de logotipo, cuatro fondos de prueba y copia de SVG y códigos de color.
- Diseño adaptable con encabezado fijo, menú móvil y medidas de reducción de movimiento.

## 5. Requisitos funcionales

|ID|Requisito|Estado|
|---|---|---|
|RF-01|Las seis vistas se seleccionan por `#inicio`, `#servicios`, `#soluciones`, `#proyectos`, `#nosotros` y `#contacto`.|Implementado|
|RF-02|Una vista no válida en el hash cae en `#inicio`.|Implementado|
|RF-03|La cabecera permite navegar, muestra la vista activa y abre un menú en móvil.|Implementado|
|RF-04|La portada muestra imagen local con respaldo y tres pestañas: sitio comercial, catálogo y sistema de gestión.|Implementado|
|RF-05|Los seis servicios muestran título, descripción, ilustración y botón «Solicitar información».|Implementado|
|RF-06|Las seis soluciones muestran necesidad, explicación, entregable y botón de propuesta.|Implementado|
|RF-07|«Solicitar información» y «Solicitar propuesta» llevan a Contacto con el servicio preseleccionado.|Implementado|
|RF-08|Proyectos se filtra por «Todos», «Comercio», «Marketplace» y «Gestión».|Implementado|
|RF-09|Al abrir un proyecto se muestra una maqueta interactiva; la pestaña visual muestra su imagen.|Implementado|
|RF-10|La ventana de proyecto se cierra con el botón, clic fuera o `Escape`.|Implementado|
|RF-11|Cada maqueta mantiene su propio estado local: filtros, selección, lista de cotización, tareas o carrito.|Implementado|
|RF-12|El formulario valida nombre, empresa, teléfono (mínimo 8 dígitos), correo, servicio y descripción (mínimo 12 caracteres).|Implementado|
|RF-13|Al validar el formulario se muestra el paquete de datos y se puede copiar un resumen.|Implementado; sin envío|
|RF-14|El botón de WhatsApp prepara un mensaje; sin número configurado muestra el aviso y permite copiar el borrador.|Implementado; sin enlace real|
|RF-15|El Brand Kit muestra cinco variantes de logotipo y permite copiar SVG y códigos de color.|Implementado|
|RF-16|El pie de página repite navegación, cotización y acceso al Brand Kit.|Implementado|

## 6. Requisitos no funcionales

|ID|Requisito|Estado|
|---|---|---|
|RNF-01|Compilación de producción con `npm run build`.|Verificado el 2026-11-27|
|RNF-02|Verificación de tipos con `npm run lint` (`tsc --noEmit`).|Verificado el 2026-11-27|
|RNF-03|Servidor de desarrollo accesible por HTTP en el puerto indicado por Vite.|Verificado en el 3001|
|RNF-04|Tipografías Outfit, DM Sans y JetBrains Mono cargadas desde `index.html`.|Implementado|
|RNF-05|Colores centralizados en `src/index.css` y `src/data/studioData.ts`.|Implementado|
|RNF-06|Animaciones de `motion/react` con respeto a `prefers-reduced-motion`.|Implementado|
|RNF-07|Botones y ventanas con nombres accesibles y atributos `aria` básicos.|Implementado|
|RNF-08|Imágenes locales con ruta `/src/assets/images/` y copia al compilar.|Implementado|
|RNF-09|Sin backend, base de datos ni credenciales en el repositorio.|Verificado|
|RNF-10|Metadatos básicos para compartir el sitio en `index.html`.|Implementado|

## 7. Fuera de alcance

- Envío real de cotizaciones y recepción en correo o servidor.
- Número de WhatsApp definitivo y enlace `wa.me` activo.
- Base de datos, cuentas de usuario, panel administrativo o autenticación.
- Pasarelas de pago, carrito real y precios.
- Analítica, seguimiento de visitantes y SEO avanzado.
- Publicación de los proyectos demostrativos como clientes reales.
- Pruebas automatizadas.

Estos puntos deben registrarse en `Docs/MEJORAS.md` antes de implementarse.

## 8. Criterios de aceptación

El sitio se considera listo para revisión cuando:

1. `npm run lint` y `npm run build` terminan sin errores.
2. La URL del servidor responde HTTP 200 con el título de Chac Web Solutions.
3. Las seis vistas se abren desde la navegación y por hash directo.
4. Los cinco proyectos abren su maqueta y la pestaña visual muestra la imagen.
5. El formulario muestra errores específicos con datos incompletos y un resumen con datos válidos.
6. Sin número configurado, WhatsApp no abre un enlace inventado.
7. El Brand Kit copia un SVG y un color sin recargar la página.
8. En móvil el menú se abre y cierra, y no hay errores en la consola del navegador.

Los puntos 1 al 8 se verificaron en la revisión inicial del 2026-11-27, salvo el apartado de consola en móvil, que queda como revisión pendiente dentro de la etapa 04.

## 9. Stack y dependencias relevantes

|Componente|Versión instalada|Uso|
|---|---|---|
|Vite|8.4.0|Servidor de desarrollo y compilación.|
|React|19.3.1|Interfaz.|
|TypeScript|7.0.2|Verificación de tipos.|
|Tailwind CSS|4.3.5|Estilos con `@tailwindcss/vite`.|
|`@vitejs/plugin-react`|6.3.0|Integración de React en Vite.|
|`motion`|12.43.0|Animaciones de entrada y hover.|
|`lucide-react`|0.546.0|Iconos.|
|`esbuild`|0.28.2|Solo dependencia de desarrollo; alineada con Vite 8.|
|`@google/genai`|2.32.0|Declarada, sin uso en `src/`.|
|`express`|4.22.3|Declarada, sin uso en `src/`.|
|`dotenv`|17.4.2|Declarada, sin uso en `src/`.|

Node `v24.20.0` y npm `11.19.0` son las versiones verificadas en esta máquina.

---

**Documento:** Docs/PRD.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
