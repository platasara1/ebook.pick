## Prompt del coding agent · Publicar ebooks y sección Leer

**P · Persona:** Actúa como desarrollador web y diseñador de apps para jóvenes creadores.

**I · Instrucciones:**
1. En Supabase, agrega a la tabla `ebooks` dos datos nuevos: si el ebook está publicado (sí/no, empieza en "no") y el nombre de autor (un apodo que el autor elige). Lo que no está publicado sigue siendo privado.
2. En la pantalla de crear (la caja "¿Te gusta cómo quedó?"), cuando el ebook ya esté guardado, muestra el botón **Publicar 🌍**. Al tocarlo, pide un **nombre de autor** (apodo, no el nombre real ni el correo) y publica el ebook. Si ya está publicado, el botón dice **Dejar de publicar**.
3. En **Mis ebooks**, debajo de cada ebook, pon un botón **Publicar 🌍** (pide el nombre de autor la primera vez). Si ya está publicado, muestra la etiqueta "Público" y el botón **Dejar de publicar**.
4. Crea la sección **Leer** (`/leer`): una cuadrícula con la portada, el título y el nombre de autor de cada ebook publicado, del más nuevo al más viejo. Cualquiera puede entrar sin cuenta.
5. Al tocar un ebook en Leer, ábrelo en `/leer/[id]` para leerlo hoja por hoja, con su diseño y colores, pero sin botones para editar.
6. En la pantalla de inicio, junto al cuadro "Entra a tu cuenta", agrega el botón **Entrar como lector 📖** que lleva a **Leer** sin pedir cuenta. En el encabezado agrega también el enlace **Leer**.

**D · Destinatario:** Emprendedores y creadores que hacen su ebook en ebook.pick, y lectores (con o sin cuenta) que quieren descubrir ebooks.

**L · Límites:**
- No cambies las plantillas (`src/app/crear/Plantilla.tsx`) ni cómo se crea y guarda un ebook hoy.
- Nunca muestres el correo ni el nombre real del autor, solo el nombre de autor que eligió.
- Un ebook solo se puede publicar o despublicar por su dueño. Los no publicados nunca se ven en Leer.
- Todavía no hagas favoritos (ebooks ni autores): eso es el paso 2.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En mi link: en la pantalla de inicio veo **Entrar como lector 📖**. En **Mis ebooks** toco **Publicar 🌍** debajo de mi ebook, pongo mi nombre de autor y lo veo en **Leer**.
- Desde otro navegador sin cuenta entro a **Leer**, abro el ebook y lo puedo leer.
- Toco **Dejar de publicar** y desaparece de Leer.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos:**
- Paso 2: favoritos. Con cuenta, guardar ebooks favoritos ⭐ y seguir autores favoritos.
