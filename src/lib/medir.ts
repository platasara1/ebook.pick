import posthog from "posthog-js";

// Los momentos importantes de ebook.pick. Solo datos sin nombres ni correos.
type Evento =
  | "generar_ideas"
  | "empezar_ebook"
  | "ebook_generado"
  | "ebook_guardado"
  | "ebook_publicado"
  | "ebook_leido"
  | "ebook_escuchado";

export function medir(
  evento: Evento,
  datos?: Record<string, string | number | boolean>,
  alSalir = false,
) {
  try {
    // alSalir: la página va a cambiar, así que lo mandamos de inmediato para no perderlo.
    posthog.capture(
      evento,
      datos,
      alSalir ? { send_instantly: true, transport: "sendBeacon" } : undefined,
    );
  } catch {
    // Si PostHog no carga (por ejemplo, un bloqueador), la app sigue funcionando.
  }
}
