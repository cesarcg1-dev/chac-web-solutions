# CONTENT — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Inventario de textos, datos estructurados e imágenes

## 1. Advertencia general

Los cinco proyectos del portafolio están marcados como `Demostrativo`. Sus nombres, productos y maquetas sirven para mostrar capacidades, no para atribuirse clientes reales.

Los datos reales de contacto están en `Docs/DATOSREALES.md` y se publican en el pie de página desde `CONTACT_DETAILS`: WhatsApp `811 1917 150`, correo `cesarcg1@gmail.com` y dirección en Monterrey. `CONTACT_INTEGRATION_CONFIG` mantiene `whatsappPhoneE164` vacío y `quoteEndpoint` como destino previsto, sin solicitudes implementadas. `.env.example` contiene solo marcadores de posición.

## 2. Identidad y metadatos

|Elemento|Valor|
|---|---|
|Nombre del proyecto|Chac Web Solutions|
|Título del documento HTML|Chac Web Solutions — Soluciones digitales para tu negocio|
|Descripción del documento HTML|Desarrollamos herramientas y experiencias digitales que ayudan a los negocios a mejorar su presencia, organizar sus operaciones y crecer.|
|Idioma del documento|`es`|
|Carpeta del código|`chac-web-solutions/`|
|URL observada en esta sesión|`http://localhost:3001/`|
|Versión de la documentación|`1.0.0`|
|Versión en `package.json`|`0.0.0`|

Definido en `index.html`, `metadata.json` y `package.json`.

## 3. Vistas y rutas

|Hash|Vista|Contenido principal|
|---|---|---|
|`#inicio`|Inicio|Portada, pestañas de interfaces, adelanto de servicios y proyectos.|
|`#servicios`|Servicios|Seis capacidades con ilustración y acceso a contacto.|
|`#soluciones`|Soluciones|Seis necesidades del negocio con entregable y propuesta.|
|`#proyectos`|Proyectos|Cinco proyectos demostrativos con filtro y maqueta interactiva.|
|`#nosotros`|Nosotros|Presentación, cinco principios y acceso al Brand Kit.|
|`#contacto`|Contacto|WhatsApp preparado y formulario de cotización.|

La lectura del hash ocurre en `src/App.tsx`. Si el hash no corresponde a una vista válida, se muestra `#inicio`.

## 4. Textos de la interfaz

### Cabecera (`src/components/Navbar.tsx`)

|Texto|Cuándo aparece|
|---|---|
|`CHAC`|Marca en la cabecera; su nombre accesible es `Chac Web Solutions, ir a Inicio`.|
|`Inicio`, `Servicios`, `Soluciones`, `Proyectos`, `Nosotros`|Enlaces de la navegación principal y del menú móvil.|
|`Contacto`|Botón de acción de la cabecera y del menú móvil.|
|`Abrir menú` / `Cerrar menú`|Nombre accesible del botón móvil según su estado.|

### Inicio (`src/components/HomeView.tsx`)

|Texto|Cuándo aparece|
|---|---|
|`Diseño web · Comercio electrónico · Sistemas operativos`|Etiqueta de la portada.|
|`Soluciones digitales para tu negocio.`|Titular principal.|
|`Desarrollamos herramientas y experiencias digitales que ayudan a los negocios a mejorar su presencia, organizar sus operaciones y crecer.`|Descripción de la portada.|
|`Explorar servicios` / `Solicitar cotización`|Acciones de la portada.|
|`Sitio comercial`, `Catálogo en línea`, `Sistema de gestión`|Pestañas del laboratorio de interfaces.|
|`Ver proyectos demostrativos`|Acción bajo las pestañas.|
|`Seis áreas de servicio con enfoque comercial`|Título del adelanto de servicios.|
|`Ver mapa completo de servicios`|Acción del adelanto.|
|`Cinco proyectos para explorar en detalle`|Título del adelanto de proyectos.|
|`Abrir maqueta interactiva` / `Probar maqueta`|Acciones de los proyectos en Inicio.|

### Servicios (`src/components/ServicesView.tsx`)

La cabecera dice `Seis capacidades digitales diseñadas para negocios reales`. Los seis servicios salen de `SERVICES` en `src/data/studioData.ts`:

|ID|Título|Descripción|
|---|---|---|
|01|`Diseño y presencia digital`|Páginas web, identidad corporativa, logotipos e imágenes.|
|02|`Marketing y publicidad`|Campañas, promociones, temporadas y redes sociales.|
|03|`Comercio y ventas`|Catálogos, tiendas en línea y herramientas comerciales.|
|04|`Aplicaciones y gestión empresarial`|Sistemas administrativos, inventarios y digitalización de operaciones.|
|05|`Analítica y optimización`|Estadísticas, indicadores, seguimiento y reportes de resultados.|
|06|`Automatización y soporte`|Inteligencia artificial, integraciones, mantenimiento y asistencia técnica.|

Cada tarjeta incluye el botón `Solicitar información`, que lleva a Contacto con ese título preseleccionado.

### Soluciones (`src/components/SolutionsView.tsx`)

La cabecera dice `Soluciones construidas desde los retos cotidianos del negocio`. Las seis necesidades de `SOLUTIONS` son:

|Necesidad|Entregable|
|---|---|
|`Tener presencia profesional en Internet`|`Sitio web institucional y arquitectura de marca coherente`|
|`Mostrar productos y servicios`|`Catálogos interactivos y tiendas en línea estructuradas`|
|`Conseguir nuevos clientes`|`Campañas digitales y páginas enfocadas en conversión`|
|`Organizar operaciones`|`Aplicaciones administrativas y flujos de trabajo internos`|
|`Automatizar tareas`|`Integraciones entre herramientas y asistencia técnica`|
|`Medir resultados comerciales`|`Tableros de indicadores y reportes periódicos claros`|

Cada bloque muestra el servicio relacionado y el botón `Solicitar propuesta para esta necesidad`.

### Proyectos y maquetas

La cabecera dice `Cinco sistemas y plataformas en gran formato`. Los filtros son `Todos (5)`, `Comercio`, `Marketplace` y `Gestión`. Los proyectos de `PROJECTS` son:

|ID|Nombre|Categoría|Estado|
|---|---|---|---|
|`16wood`|16Wood|Comercio|Demostrativo|
|`maquina-util`|Máquina Útil|Marketplace|Demostrativo|
|`mtto-mex`|MTTO Mex|Gestión|Demostrativo|
|`to-do-f1`|To-Do-F1|Gestión|Demostrativo|
|`ruta-4x4`|RUTA 4X4|Comercio|Demostrativo|

La ventana de detalle (`src/components/ProjectModal.tsx`) ofrece `Maqueta interactiva` y `Presentación visual`, el botón `Cotizar una solución similar` y el nombre accesible `Cerrar vista previa`. Cada maqueta tiene datos de ejemplo propios: maderas, maquinaria, órdenes de mantenimiento, tareas o accesorios 4x4.

### Nosotros y Brand Kit (`src/components/AboutView.tsx`, `src/components/BrandKitDrawer.tsx`)

- Titular: `Tecnología aplicada a las necesidades reales del negocio`.
- Botones: `Conversar sobre un proyecto`, `Ver variantes de logotipo` y `Abrir Brand Kit`.
- Los cinco principios son: `Filosofía de trabajo`, `Compromiso con los clientes`, `Enfoque en soluciones prácticas`, `Desarrollo progresivo` y `Tecnología aplicada a necesidades reales`.
- El cajón muestra las variantes `01. Horizontal`, `02. Vertical`, `03. Isotipo independiente`, `04. Monocromática` y `05. Para fondos oscuros`.
- Las superficies de prueba son `Marfil #FFFDF8`, `Crema #F7F1E8`, `Carbón #292725` y `Azul profundo #173B53`.
- Los botones de copia dicen `Copiar SVG`, `SVG copiado` y `Copiado`.

### Contacto (`src/components/ContactView.tsx`)

|Texto|Cuándo aparece|
|---|---|
|`Inicia una conversación o solicita tu cotización`|Titular de la vista.|
|`WhatsApp directo`|Bloque de atención directa.|
|`Iniciar conversación por WhatsApp`|Botón del bloque de WhatsApp.|
|`Canal WhatsApp preparado para enlace comercial`|Aviso cuando no hay número configurado.|
|`Copiar mensaje` / `Borrador copiado`|Copia del mensaje preparado.|
|`Formulario de cotización`|Titular del formulario.|
|`Preparar solicitud`|Botón de envío de la interfaz.|
|`Datos validados y listos para integración de envío`|Panel mostrado tras validar.|
|`Sin envío simulado`|Etiqueta del panel; aclara que no hay envío real.|
|`Copiar resumen de solicitud` / `Resumen copiado`|Acciones del resumen.|
|`Seguir editando`|Cierra el panel y mantiene los datos.|
|`Ingresa tu nombre completo.`, `Indica el nombre de tu negocio o empresa.`, `Ingresa un teléfono de contacto.`, `Ingresa al menos 8 dígitos válidos.`, `Ingresa tu correo electrónico.`, `Verifica el formato del correo electrónico.`, `Selecciona un tipo de servicio.`, `Describe brevemente tu proyecto o necesidad (mínimo 12 caracteres).`|Mensajes de validación.|

Los campos son `nombre`, `empresa`, `telefono`, `correo`, `tipoServicio` y `descripcion`. El servicio se preselecciona al llegar desde Servicios, Soluciones o una maqueta.

### Pie de página (`src/components/Footer.tsx`)

Incluye `Navegación`, `Identidad y cotización`, `Solicitar cotización`, `Ver variantes de logotipo (Brand Kit)` y `© 2026 Chac Web Solutions. Todos los derechos reservados.`

## 5. Datos estructurados

Toda la información editable del sitio vive en `src/data/studioData.ts`:

|Exportación|Contenido|
|---|---|
|`ViewId`|Los seis identificadores de vista.|
|`NAV_ITEMS`|Cinco enlaces de navegación; Contacto se agrega como acción.|
|`HERO_IMAGE`|Ruta de la imagen principal.|
|`SERVICES`|Seis servicios con `id`, `number`, `title`, `description` y `graphicType`.|
|`SOLUTIONS`|Seis soluciones con `need`, `explanation`, `deliverable` y `serviceId`.|
|`PROJECTS`|Cinco proyectos con `category`, `status`, `image`, `fallbackTone` y `mockupSubtitle`.|
|`ABOUT_PILLARS`|Cinco principios de trabajo.|
|`AZUL_PROFESIONAL_PALETTE`|Siete colores del logotipo.|
|`TIERRA_MODERNA_PALETTE`|Diez colores generales del sitio.|
|`CONTACT_DETAILS`|Datos reales del pie de página: nombre, WhatsApp, correo y dirección; fuente: `Docs/DATOSREALES.md`.|
|`CONTACT_INTEGRATION_CONFIG`|`whatsappPhoneE164` vacío y `quoteEndpoint` con valor `/api/cotizacion`.|

## 6. Imágenes locales

Todas están en `src/assets/images/` y se sirven con rutas absolutas desde la raíz:

|Archivo|Uso|
|---|---|
|`hero_studio_mockups_1795820431994.jpg`|Composición de la portada.|
|`project_16wood_1795820431890.jpg`|Proyecto 16Wood.|
|`project_maquina_util_1795820433921.jpg`|Proyecto Máquina Útil.|
|`project_mtto_mex_1795820433387.jpg`|Proyecto MTTO Mex.|
|`project_todo_f1_1795820434334.jpg`|Proyecto To-Do-F1.|
|`project_ruta_4x4_1795820434747.jpg`|Proyecto RUTA 4X4.|

`vite.config.ts` copia esta carpeta a `dist/src/assets/` durante la compilación para conservar las rutas absolutas.

## 7. Atajos y comportamientos

|Elemento|Valor|
|---|---|
|Navegación|Hash de `window.location`; `pushState` al pulsar un enlace interno.|
|Desplazamiento|`window.scrollTo` con `behavior: 'smooth'` al cambiar de vista.|
|Cierre de ventanas|`Escape`, botón de cierre o clic en el fondo oscuro.|
|Accesibilidad|Pestañas con `aria-selected`, menú con `aria-expanded`, diálogos con `aria-modal`.|
|Movimiento|`prefers-reduced-motion` reduce animaciones y desplazamiento suave.|

---

**Documento:** Docs/CONTENT.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
