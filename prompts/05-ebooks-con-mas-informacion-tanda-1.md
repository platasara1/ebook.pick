## Prompt del coding agent · Ebooks de ejemplo con mucha más información (tanda 1 de 3)

**P · Persona:** Actúa como editor de contenido para emprendedores jóvenes y desarrollador web.

**I · Instrucciones:**
1. En `src/content/ebooks-ejemplo.ts`, reescribe los **primeros 10 ebooks** de la lista (los 3 de negocios, los 2 de cocina, los 2 de salud, los 2 de educación y "Instagram para tu emprendimiento").
2. Cada uno de esos 10 ebooks queda con **8 capítulos**. Mantén los capítulos que ya tiene y agrega 4 nuevos que sigan el mismo tema.
3. Cada capítulo tiene unos 3 párrafos: un consejo claro, un ejemplo real con un emprendedor joven inventado y pasos numerados para aplicarlo hoy.
4. **Cada página queda llena de texto**, como en la captura del editor: unas 250 palabras por página, sin espacios vacíos. Si un capítulo tiene más texto, sigue en una página extra justo después (las páginas `extra: true` que ya existen, sin título propio).
5. Alarga también la introducción, a unos 2 párrafos, y el cierre, con un reto final.
6. Mantén el mismo título, subtítulo, autor, diseño y colores de cada ebook, para que se reconozcan.
7. Vuelve a cargarlos en Supabase con el script `scripts/ebooks-ejemplo.mjs`. Como cada ebook tiene un id fijo, se actualizan sin duplicarse.

**D · Destinatario:** Emprendedores jóvenes y lectores de la sección Leer de ebook.pick que quieren aprender algo útil de verdad.

**L · Límites:**
- No toques los otros 20 ebooks de ejemplo: van en las tandas 2 y 3.
- No cambies ni borres los ebooks que crearon los usuarios.
- No cambies el diseño de las plantillas (`src/app/crear/Plantilla.tsx`) ni la sección Leer.
- Todo el texto en español, sin "lorem ipsum" y sin nombres de personas reales.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- En https://ebook-pick.vercel.app/leer abro "Emprende desde tu casa con poco dinero" y veo 8 capítulos largos, con consejos, ejemplos y pasos, y cada página está llena de texto.
- Los otros 20 ebooks de ejemplo siguen como estaban.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.

**Siguientes pasos (prompts aparte):**
- Tanda 2: los ebooks 11 al 20, igual que este.
- Tanda 3: los ebooks 21 al 30, igual que este.
- Portadas que digan claramente de qué se trata cada ebook, la foto del autor en un circulito abajo y foto de perfil para los usuarios. Este va aparte porque hay que guardar fotos, y eso es más grande.
