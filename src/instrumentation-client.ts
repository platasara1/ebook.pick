import posthog from "posthog-js";

// PostHog es el contador del local: cuenta visitas y qué toca la gente.
// La llave de PostHog es pública a propósito; no mandamos correos ni nombres.
const llave = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (llave) {
  posthog.init(llave, {
    api_host:
      process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    defaults: "2026-05-30",
    person_profiles: "identified_only",
    session_recording: { maskAllInputs: true },
  });
}
