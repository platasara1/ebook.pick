## Prompt del coding agent · Ideas que cambian en cada visita

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web en Next.js.

**I · Instrucciones:**
1. En `src/app/crear/Creador.tsx`, en la sección **"¿Sin ideas? Elige una"**, haz que cada vez que alguien entra a la pantalla de Crear vea un grupo distinto de ideas: de las 7 ideas de la temática escogida, muestra **4 al azar y en orden mezclado**.
2. Cuando la persona cambie de temática, muestra también 4 ideas al azar de esa nueva temática.
3. Agrega un botón pequeño **"Ver otras ideas"** debajo de la lista que vuelva a mezclar y muestre otras 4 ideas de la misma temática, sin recargar la página.
4. Haz la mezcla solo en el navegador, después de que la página cargue (por ejemplo con `useEffect`), para que no salga un error de "la página del servidor no coincide con la del navegador". Mientras carga, puedes mostrar las primeras 4 ideas en su orden normal.
5. No cambies las ideas en `src/content/ejemplo.ts`: solo cambia cuáles se muestran y en qué orden.

**D · Destinatario:** Emprendedores y creadores de contenido que entran a ebook.pick buscando inspiración para su ebook y que, si vuelven, quieren ver ideas nuevas.

**L · Límites:**
- No cambies la portada (Inicio) ni la mesa de mini portadas: esas siguen igual.
- No cambies el botón "Usar idea", lo que hace al tocarlo, ni el diseño de la lista (mismos colores, letras y estilo).
- No toques `src/app/crear/Plantilla.tsx`, ni el guardado en "Mis ebooks", ni Publicar y Leer.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Entro a ebook-pick.vercel.app/crear, miro las ideas, recargo la página y veo ideas distintas o en otro orden.
- Toco "Ver otras ideas" y cambian sin recargar.
- Cambio de temática y salen 4 ideas de esa temática.
- "Usar idea" sigue funcionando igual que antes.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
