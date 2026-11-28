# ESTILOS — Chac Web Solutions

**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0  
**Tipo:** Guía de diseño visual

## 1. Identidad visual

La marca CHAC usa un símbolo hexagonal inspirado en la letra **C**, con un nodo verde que representa una conexión digital. El logotipo combina el símbolo con las palabras `CHAC` y `WEB SOLUTIONS`.

Conviven dos familias de color con roles distintos:

- **Azul Profesional:** arquitectura del símbolo y acentos tecnológicos.
- **Tierra Moderna:** superficies cálidas del sitio, tipografía editorial y acentos orgánicos.

No se usa modo oscuro general: las secciones oscuras son bloques deliberados dentro de la página.

## 2. Paleta Azul Profesional

Definida en `AZUL_PROFESIONAL_PALETTE` (`src/data/studioData.ts`) y en `ChacLogo.tsx`.

|Color|Hex|Uso|
|---|---|---|
|Azul petróleo oscuro|`#12364A`|Estructura base y contraste principal.|
|Azul profundo|`#173B53`|Cuerpo geométrico dominante y botones primarios.|
|Azul medio|`#347F9D`|Facetas interiores, transición y etiquetas monoespacio.|
|Azul claro|`#82C4D9`|Luz digital y trazos de conexión.|
|Verde acento|`#83A94B`|Nodo de enlace geométrico.|
|Verde lima suave|`#A0B85B`|Destello interior del nodo.|
|Blanco|`#FFFFFF`|Espacio negativo y versión oscura del logotipo.|

## 3. Paleta Tierra Moderna

Definida en `TIERRA_MODERNA_PALETTE` y como variables en `src/index.css`.

|Color|Hex|Uso|
|---|---|---|
|Crema|`#F7F1E8`|Fondo general de la página.|
|Marfil|`#FFFDF8`|Tarjetas y superficies limpias.|
|Arena|`#E8D9C5`|Bordes sutiles y divisiones.|
|Topo|`#B5A18C`|Detalles arquitectónicos.|
|Café oscuro|`#43352F`|Titulares editoriales.|
|Carbón|`#292725`|Texto principal y bloques oscuros.|
|Verde olivo|`#78866A`|Acento orgánico sereno.|
|Verde salvia|`#A8B79A`|Superficies suaves de apoyo.|
|Terracota|`#C76F4B`|Acción editorial cálida.|
|Mostaza|`#D6A94D`|Énfasis complementario.|

Los nombres de variable en `@theme` son `--color-crema`, `--color-marfil`, `--color-arena`, `--color-topo`, `--color-cafe`, `--color-carbon`, `--color-olivo`, `--color-salvia`, `--color-terracota`, `--color-mostaza`, `--color-azul-petroleo`, `--color-azul-profundo`, `--color-azul-medio`, `--color-azul-claro`, `--color-verde-acento` y `--color-verde-lima`.

## 4. Tipografía

|Rol|Familia|Origen|
|---|---|---|
|Display|Outfit|`index.html`, variable `--font-display` en `src/index.css`.|
|Cuerpo|DM Sans|`index.html`, variable `--font-sans`.|
|Datos y códigos|JetBrains Mono|`index.html`, variable `--font-mono`.|

Las familias se cargan desde Google Fonts en `index.html`. La raíz usa DM Sans y todos los encabezados usan Outfit. Los números de catálogo y estados usan `font-mono` o `tabular-nums` para alinearse.

## 5. Estructura de pantalla

|Zona|Características|
|---|---|
|Cabecera|`sticky top-0`, fondo crema semitransparente, altura 64 px, marca a la izquierda, navegación al centro y botón «Contacto» a la derecha.|
|Contenedores|`max-w-7xl` con `px-4 sm:px-6 lg:px-8`.|
|Cuadrículas|Composiciones de 12 columnas en `lg`, con bloques alternos de 5, 6 y 7 columnas.|
|Secciones|Formatos editoriales alternos: crema, marfil, carbón, azul profundo y acentos de terracota u olivo.|
|Fondo de cuadrícula|Clases `.studio-grid-bg` y `.studio-grid-dark`, con retícula de 48 px.|
|Pie de página|Fondo carbón con navegación, acceso al Brand Kit y aviso de copyright.|

## 6. Componentes

- **Botón principal:** fondo azul profundo, texto marfil, esquinas `rounded-lg`, hover a azul petróleo.
- **Botón secundario:** borde café o topo, fondo marfil, hover más oscuro.
- **Pestañas:** contenedor con fondo arena o carbón; la pestaña activa usa marfil y texto azul petróleo.
- **Tarjetas:** `rounded-2xl`, borde arena, relleno generoso y números grandes en color con opacidad.
- **Maquetas:** ventanas con barra superior oscura, etiquetas monoespacio y estado `Demostrativo`.
- **Iconos:** todos vienen de `lucide-react`. Los botones de solo icono llevan `aria-label`.
- **Imágenes:** usan rutas `/src/assets/images/...`; si fallan, muestran un degradado de respaldo con el nombre del proyecto.
- **Ventana de proyecto:** diálogo centrado, `aria-modal="true"`, fondo oscuro con desenfoque y cierre por botón, clic fuera o `Escape`.
- **Cajón de identidad:** panel lateral derecho con superficies de prueba, cinco variantes de logotipo y botones «Copiar SVG».

El SVG del logotipo se genera en `getChacLogoSvgMarkup` (`src/components/ChacLogo.tsx`); las cinco variantes son horizontal, vertical, isotipo, monocromática y para fondos oscuros.

## 7. Movimiento y accesibilidad

- Las entradas y desplazamientos usan `motion/react` con duraciones cortas (0.3 a 0.55 s).
- `whileInView` revela tarjetas y principios de trabajo una sola vez.
- `src/index.css` reduce animaciones, transiciones y desplazamiento suave cuando el sistema pide `prefers-reduced-motion`.
- La cabecera móvil expone `aria-expanded` y cambia entre «Abrir menú» y «Cerrar menú».
- Los diálogos tienen `role="dialog"`, `aria-modal="true"` y un título asociado por `aria-labelledby`.
- Las pestañas de la portada usan `role="tablist"` y `aria-selected`.

## 8. Restricciones

1. No introducir un color nuevo sin actualizar este documento, `src/index.css` y `src/data/studioData.ts`.
2. No reemplazar las tres tipografías sin revisar `index.html` y este documento.
3. No presentar los proyectos demostrativos como trabajos reales de clientes.
4. No agregar datos de contacto inventados para mejorar el aspecto del formulario.
5. Todo cambio visual debe verificarse con **Ctrl+F5** y registrarse en `Docs/CHANGELOG.md`.

---

**Documento:** Docs/ESTILOS.md  
**Proyecto:** Chac Web Solutions  
**Versión:** 1.0.0
