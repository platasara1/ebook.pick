# Ficha del producto: ebook.pick

## La frase
ebook.pick es una app con IA para emprendedores y creadores de contenido que quieren hacer un ebook pero no saben de qué, que les da ideas y les arma la plantilla de su ebook con Claude.

## El problema
Mucha gente quiere crear un ebook (para su negocio, para vender o para compartir lo que sabe), pero se bloquea al empezar: no sabe de qué escribir, cómo ordenar sus ideas ni cómo darle un diseño bonito. Hoy busca ideas sueltas en internet o lo deja para después.

## Para quién es
Emprendedores, creadores de contenido y personas sin experiencia en diseño ni en escritura que quieren su propio ebook.

## La acción principal (función estrella del MVP)
Escribir su idea y recibir una propuesta de ebook hecha con Claude (título, para quién es y capítulos) para guardarla en "Mis ebooks".

## Pantallas (del boceto)
1. Lo que ve alguien al entrar: logo ebook.pick con menú ☰, la frase "¿No sabes qué ebook crear? ¡Deja que ebook.pick te inspire!", una ilustración de libros y el botón **Generar ideas**.
2. La acción principal: "Tu ebook ideal está por llegar · Ayúdate con Claude", el campo **Escribe tu idea…** y el botón **Guardar mi idea**.
3. Qué pasa después: "Mis ebooks", donde encuentra las plantillas de sus ebooks hechas con Claude según su gusto, en una cuadrícula. Abajo hay una barra con **Mis e-books · Ideas · Ajustes**.

## Cómo usa cada herramienta
- **Landing (GitHub + Vercel):** cuenta qué es ebook.pick, cómo funciona en 3 pasos y lleva al botón **Generar ideas**.
- **Cuentas (WorkOS):** la gente entra con su cuenta de Google.
- **Datos (Supabase):** guarda las ideas y los ebooks de cada persona; cada usuario ve solo los suyos.
- **Métricas (PostHog):** cuántas personas entran, cuántas tocan **Generar ideas** y cuántas guardan una idea.
- **Agente de voz (ElevenLabs):** un asistente que responde las dudas de los usuarios sobre ebook.pick.

## Marca
- Nombre: ebook.pick
- Colores: principal #6D28D9 (morado) · secundario #FACC15 (amarillo)
- Estilo: divertido y creativo

## Ruta por capas
- Capa 1 · Landing: la página de ebook.pick publicada en Vercel con la frase, los 3 pasos y el botón **Generar ideas**.
- Capa 2 · Cuentas: entrar con Google para llegar a la pantalla de **Escribe tu idea**.
- Capa 3 · Datos: guardar las ideas y los ebooks en Supabase y mostrarlos en **Mis ebooks**.
- Capa 4 · Métricas: medir entradas, clics en **Generar ideas** e ideas guardadas.
- Capa 5 · Agente de voz: un asistente de voz que responde las preguntas frecuentes.

## Qué sigue (fuera del MVP)
- Subir la idea desde un PDF, un audio, un documento de Word o un diseño de Canva.
- Descargar el ebook terminado.
- Más plantillas y estilos para elegir.

## Preguntas que responde el agente de voz
1. ¿Qué es ebook.pick?
2. ¿Cómo creo mi primer ebook?
3. ¿Dónde encuentro los ebooks que guardé?
4. ¿Es gratis?
5. ¿Puedo cambiar la plantilla de mi ebook?
