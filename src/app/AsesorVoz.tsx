import { createElement } from "react";
import Script from "next/script";

// Pick, el asesor de voz de ebook.pick (ElevenLabs).
// Aparece como un botón flotante abajo a la derecha. El id del asesor no es secreto.
const idAsesor = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;

export default function AsesorVoz() {
  if (!idAsesor) return null;
  return (
    <>
      {createElement("elevenlabs-convai", { "agent-id": idAsesor })}
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed"
        strategy="afterInteractive"
      />
    </>
  );
}
