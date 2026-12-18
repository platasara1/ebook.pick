## Prompt del coding agent · Escuchar los ebooks en voz alta

**P · Persona:** Actúa como diseñador de apps para jóvenes y desarrollador web en Next.js, con experiencia en accesibilidad y audio en el navegador.

**I · Instrucciones:**
1. Crea un componente nuevo `src/app/leer/Escuchar.tsx` (cliente) con un reproductor para escuchar el ebook en voz alta usando la voz del aparato (la función de voz que ya trae el navegador, `speechSynthesis`). Es gratis y no necesita claves.
2. Ponlo en `src/app/leer/LectorEbook.tsx`, arriba de la portada, para que salga en cada ebook de la página Leer.
3. Lo que se lee, en orden: el título y el autor, la introducción, cada capítulo (su título y su texto) y el cierre, tomados de los datos del ebook. Divide el texto por párrafos para que la voz no se corte en ebooks largos.
4. Controles del reproductor:
   - Botón grande **"Escuchar"** que cambia a **"Pausa"** y a **"Seguir"**.
   - Botón **"Detener"**, y botones para ir al capítulo anterior y al siguiente.
   - Un texto que diga qué se está leyendo, por ejemplo "Capítulo 2 · Un perfil que explica".
   - Velocidad: 0.8x, 1x y 1.25x.
   - Un menú **"Voz"** que muestre solo las voces en español del aparato.
5. Escoge sola la voz más bonita: entre las voces en español, prefiere primero las que en su nombre digan "Natural", "Neural", "Online", "Premium", "Enhanced" o "Google"; después las de Latinoamérica (es-CO, es-MX, es-US, es-419) y por último cualquier otra en español. Guarda la voz y la velocidad que la persona escoja en el navegador (localStorage), para que la próxima vez sigan iguales.
6. Si el aparato no tiene voz en el navegador, oculta los botones y muestra un mensaje amable: "Tu navegador no puede leer en voz alta. Prueba en Chrome, Edge o Safari."
7. Cuando la persona salga de la página, detén la voz.
8. Mide con PostHog cuando alguien empieza a escuchar (`medir("ebook_escuchado")`), sin datos personales.
9. Usa el estilo aesthetic de la app: tarjeta crema con borde lavanda, botón principal morado, letras Playfair Display y Caveat, esquinas redondeadas y botones de al menos 44 px para el dedo.

**D · Destinatario:** Emprendedores, creadores de contenido y lectores de la comunidad que quieren escuchar un ebook mientras caminan, cocinan o descansan la vista.

**L · Límites:**
- No uses ElevenLabs ni ningún servicio pagado para esta voz: solo la voz del aparato.
- No cambies `src/app/crear/Plantilla.tsx`, la forma en que se ve el ebook, la página Crear, Mis ebooks ni el agente de voz Pick.
- No cambies los textos de los ebooks.
- Usa solo el stack del proyecto. Las claves secretas van en .env.local y en Vercel, nunca en el código.
- Mantén el pie de página "Hecho en NEXT" y que se vea bien en celular.

**E · Estructura y cómo sabremos que quedó:**
- Entro a ebook-pick.vercel.app/leer, abro un ebook y veo la tarjeta con el botón **"Escuchar"**.
- Lo toco y una voz en español empieza a leer el título y la introducción.
- Puedo pausar, seguir, saltar al siguiente capítulo, cambiar la velocidad y escoger otra voz.
- Funciona en celular y en computador.
- Al terminar: verifica con npm run build, haz commit con un mensaje corto en español y git push. Explícame en 2 líneas qué cambió.
