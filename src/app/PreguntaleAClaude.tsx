"use client";

import { useEffect, useRef, useState } from "react";

type Mensaje = { role: "user" | "assistant"; content: string };

const sugerencias = [
  "¿Qué ebook podría vender en mi emprendimiento?",
  "Dame 5 títulos llamativos para mi ebook",
  "¿Cómo le cuento a la gente que lancé mi ebook?",
];

// Ventana flotante para preguntarle a Claude lo que quieras sobre tu ebook.
// Si hay un ebook en pantalla, Claude lo lee para dar mejores respuestas.
export default function PreguntaleAClaude({ ebook }: { ebook?: string }) {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const finRef = useRef<HTMLDivElement>(null);
  const entradaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    finRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensajes, cargando]);

  useEffect(() => {
    if (abierto) entradaRef.current?.focus();
  }, [abierto]);

  async function preguntar(pregunta: string) {
    const limpia = pregunta.trim();
    if (!limpia || cargando) return;
    const nuevos: Mensaje[] = [...mensajes, { role: "user", content: limpia }];
    setMensajes(nuevos);
    setTexto("");
    setError("");
    setCargando(true);
    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modo: "chat", preguntas: nuevos.slice(-20), ebook }),
      });
      const datos = await res.json();
      if (!res.ok) throw new Error(datos.error ?? "Claude no respondió. Inténtalo otra vez.");
      setMensajes([...nuevos, { role: "assistant", content: datos.respuesta }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Claude no respondió. Inténtalo otra vez.");
      setMensajes(mensajes);
      setTexto(limpia);
    } finally {
      setCargando(false);
    }
  }

  return (
    <>
      {!abierto && (
        <button
          type="button"
          onClick={() => setAbierto(true)}
          className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-foreground px-5 py-3.5 font-semibold text-white shadow-[0_6px_0_#4C1D95] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#4C1D95]"
        >
          <span aria-hidden="true">💬</span> Pregúntale a Claude
        </button>
      )}

      {abierto && (
        <section
          role="dialog"
          aria-label="Pregúntale a Claude"
          className="fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-[0_20px_60px_rgba(30,16,51,0.25)] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between bg-morado px-5 py-4 text-white">
            <div>
              <h2 className="text-lg font-bold">Pregúntale a Claude</h2>
              <p className="text-sm text-white/80">
                {ebook ? "Ya leyó tu ebook." : "Tu ayudante para crear ebooks."}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAbierto(false)}
              aria-label="Cerrar"
              className="rounded-full px-3 py-1 text-2xl leading-none hover:bg-white/15"
            >
              ×
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {mensajes.length === 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted">Escribe tu pregunta o prueba con una de estas:</p>
                {sugerencias.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => preguntar(s)}
                    className="block w-full rounded-2xl border-2 border-border px-4 py-2.5 text-left text-sm font-medium hover:border-morado"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {mensajes.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto rounded-br-md bg-lila text-foreground"
                    : "rounded-bl-md bg-card text-foreground"
                }`}
              >
                {m.content}
              </div>
            ))}
            {cargando && (
              <p className="rounded-2xl rounded-bl-md bg-card px-4 py-2.5 text-[15px] text-muted">
                Claude está escribiendo…
              </p>
            )}
            {error && (
              <p role="alert" className="rounded-2xl bg-amarillo/30 px-4 py-2.5 text-sm text-foreground">
                {error}
              </p>
            )}
            <div ref={finRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              preguntar(texto);
            }}
            className="flex items-end gap-2 border-t border-border p-3"
          >
            <label htmlFor="pregunta" className="sr-only">
              Tu pregunta
            </label>
            <textarea
              id="pregunta"
              ref={entradaRef}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  preguntar(texto);
                }
              }}
              rows={1}
              placeholder="Escribe tu pregunta…"
              className="max-h-32 flex-1 resize-none rounded-2xl border border-border px-4 py-2.5 outline-none focus:border-morado"
            />
            <button
              type="submit"
              disabled={cargando || !texto.trim()}
              className="rounded-full bg-morado px-4 py-2.5 font-semibold text-white disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </section>
      )}
    </>
  );
}
