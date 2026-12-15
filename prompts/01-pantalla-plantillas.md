## Prompt del coding agent · Pantalla "Crea tu ebook" con plantillas editables

**P · Persona:** Actúa como diseñador de apps y desarrollador web experto en herramientas de contenido para emprendedores.

**I · Instrucciones:**
1. Crea una página nueva en `/crear` con el título "Tu ebook ideal está por llegar" (pantalla 2 del boceto).
2. Pon un espacio tipo documento, grande y cómodo, con el texto guía "Escribe tu idea…", donde la persona escriba la idea de su ebook. Debajo, un selector de temática con estas opciones: Negocios, Cocina, Salud y bienestar, Educación, Marketing y Desarrollo personal.
3. Agrega el botón **Generar mi plantilla**. Al tocarlo, se arma una plantilla básica de ebook según la temática y la idea: portada (título, subtítulo y autor), introducción, 4 o 5 capítulos con título y una frase de guía, y un cierre.
4. Guarda los modelos de plantilla de cada temática como datos de ejemplo en `src/content/ejemplo.ts` (títulos de capítulos, frases guía y colores de portada por temática). No uses IA ni servicios externos todavía.
5. Haz la plantilla editable: la persona puede tocar y cambiar el título, el subtítulo, el autor y el texto de cada capítulo directamente en la pantalla.
6. Muestra la plantilla como un ebook: una portada al estilo de una tapa de libro y las páginas debajo.
7. Conecta los botones **Generar ideas** de la landing (`src/app/page.tsx`) para que lleven a `/crear`.

**D · Destinatario:** Emprendedores que quieren hacer un ebook para su negocio pero no saben por dónde empezar.

**L · Límites:**
- No cambies los textos ni las secciones de la landing; solo el enlace de los botones **Generar ideas**.
- Usa solo los colores de la marca (morado #6D28D9 y amarillo #FACC15) más blanco y tonos neutros. Cada temática puede tener un color de portada, siempre de una paleta que combine con la marca. Nada de colores que choquen.
- Todavía no se guarda nada (eso es la Capa 3) y no hay login (eso es la Capa 2).
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En el link de Vercel toco **Generar ideas**, llego a `/crear`, escribo mi idea, elijo una temática, toco **Generar mi plantilla** y veo mi ebook con portada y capítulos que puedo editar.
- La pantalla se ve bien en celular y los colores combinan.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

### Siguientes pasos (otros prompts)
- Subir la idea desde un PDF o un documento de Word (está en "Qué sigue" de la ficha).
- Guardar la plantilla en "Mis ebooks" (Capa 3 · Datos).
- Generar los capítulos con Claude en lugar de los modelos de ejemplo.
