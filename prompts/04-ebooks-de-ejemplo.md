## Prompt del coding agent · 30 ebooks de ejemplo en Leer

**P · Persona:** Actúa como desarrollador web y editor de contenido para emprendedores jóvenes.

**I · Instrucciones:**
1. Crea 30 ebooks públicos de ejemplo y guárdalos de verdad en la tabla `ebooks` de Supabase, con la misma forma que usa un ebook guardado normal (`titulo`, `diseno`, `datos`, `autor`, `publicado = true`, `publicado_en`). Así se abren y se leen completos en `/leer/[id]`, igual que los de la comunidad.
2. Repártelos así: 2 por cada uno de los 14 temas de `src/content/ejemplo.ts` (negocios, cocina, salud, educación, marketing, personal, viajes, moda, mascotas, finanzas, arte, tecnología, música, fotografía), más 1 extra de negocios y 1 extra de marketing, porque son los temas favoritos de los emprendedores.
3. Cada ebook tiene un título distinto pensado para emprendedores, capítulos cortos escritos en español (texto real, nada de "lorem ipsum") y una portada diferente: mezcla las plantillas, estilos y colores que ya existen para que no se repitan dos iguales seguidas.
4. Inventa 30 nombres de autor variados (apodos o nombres ficticios, ninguno de una persona real).
5. Guárdalos con un `user_id` especial, por ejemplo `ejemplo-ebookpick`, para que no aparezcan en "Mis ebooks" de nadie y se puedan borrar todos juntos si algún día hace falta.
6. Ponles una fecha de publicación anterior a hoy, para que los ebooks que publique la comunidad salgan primero en la lista.
7. Deja el contenido en un archivo aparte (por ejemplo `src/content/ebooks-ejemplo.ts`) y un script que los cargue una sola vez sin duplicarlos si se corre de nuevo.

**D · Destinatario:** Emprendedores jóvenes y lectores que entran a ebook.pick a buscar ideas. Deben encontrar una biblioteca llena y variada desde la primera visita.

**L · Límites:**
- No cambies ni borres los ebooks que ya crearon o publicaron los usuarios.
- No cambies el diseño de las plantillas (`src/app/crear/Plantilla.tsx`) ni la forma de la sección Leer; solo se llena.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En https://ebook-pick.vercel.app/leer se ven 30 ebooks de ejemplo más los de la comunidad, cada uno con portada, título y autor distintos.
- Al tocar cualquiera, se abre y se puede leer completo.
- "Mis ebooks" de cada persona sigue mostrando solo sus propios ebooks.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
