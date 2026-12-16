import posthog from "posthog-js";

// Los momentos importantes de ebook.pick. Solo datos sin nombres ni correos.
type Evento =
  | "generar_ideas"
  | "ebook_generado"
  | "ebook_guardado"
  | "ebook_publicado"
  | "ebook_leido";

export function medir(
  evento: Evento,
  datos?: Record<string, string | number | boolean>,
) {
  try {
    posthog.capture(evento, datos);
  } catch {
    // Si PostHog no carga (por ejemplo, un bloqueador), la app sigue funcionando.
  }
}
