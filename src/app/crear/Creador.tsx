"use client";

import { useState } from "react";
import { modelos, type Capitulo, type ModeloPlantilla } from "@/content/ejemplo";
import { producto } from "@/content/producto";

type Ebook = {
  modelo: ModeloPlantilla;
  titulo: string;
  subtitulo: string;
  autor: string;
  introduccion: string;
  capitulos: Capitulo[];
  cierre: string;
};

function tituloDesdeIdea(idea: string, modelo: ModeloPlantilla) {
  const limpia = idea.trim().replace(/\s+/g, " ");
  if (!limpia) return `Mi ebook de ${modelo.tema.toLowerCase()}`;
  const corta = limpia.length > 60 ? `${limpia.slice(0, 57).trimEnd()}…` : limpia;
  return corta.charAt(0).toUpperCase() + corta.slice(1);
}

const campo =
  "w-full rounded-lg bg-transparent px-2 py-1 outline-none transition hover:bg-black/5 focus:bg-white focus:ring-2";

export default function Creador() {
  const { principal, secundario } = producto.colores;
  const [idea, setIdea] = useState("");
  const [temaId, setTemaId] = useState(modelos[0].id);
  const [ebook, setEbook] = useState<Ebook | null>(null);

  function generar() {
    const modelo = modelos.find((m) => m.id === temaId) ?? modelos[0];
    setEbook({
      modelo,
      titulo: tituloDesdeIdea(idea, modelo),
      subtitulo: modelo.subtitulo,
      autor: "Tu nombre",
      introduccion: idea.trim()
        ? `${modelo.introduccion} Mi idea: ${idea.trim()}`
        : modelo.introduccion,
      capitulos: modelo.capitulos.map((c) => ({ ...c })),
      cierre: modelo.cierre,
    });
    setTimeout(() => document.getElementById("mi-ebook")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function cambiar<K extends keyof Ebook>(clave: K, valor: Ebook[K]) {
    setEbook((e) => (e ? { ...e, [clave]: valor } : e));
  }

  function cambiarCapitulo(i: number, clave: keyof Capitulo, valor: string) {
    setEbook((e) =>
      e
        ? { ...e, capitulos: e.capitulos.map((c, j) => (j === i ? { ...c, [clave]: valor } : c)) }
        : e,
    );
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Escribe tu idea */}
      <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
        <label htmlFor="idea" className="mb-3 block text-lg font-semibold">
          Escribe tu idea…
        </label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          rows={7}
          placeholder="Por ejemplo: quiero un ebook con recetas saludables para vender en mi tienda de postres."
          className="w-full resize-y rounded-2xl border border-border bg-background p-5 text-base leading-relaxed outline-none focus:ring-2"
          style={{ ["--tw-ring-color" as string]: principal }}
        />

        <p className="mb-3 mt-6 text-lg font-semibold">Elige la temática</p>
        <div className="flex flex-wrap gap-2">
          {modelos.map((m) => {
            const activo = m.id === temaId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setTemaId(m.id)}
                className="rounded-full border px-4 py-2 text-sm font-semibold transition"
                style={
                  activo
                    ? { background: principal, borderColor: principal, color: "#fff" }
                    : { borderColor: "var(--border)", color: "var(--muted)" }
                }
              >
                {m.emoji} {m.tema}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={generar}
          className="mt-8 w-full rounded-full px-8 py-4 text-lg font-bold shadow-lg transition hover:scale-[1.02] md:w-auto"
          style={{ background: secundario, color: "#1e1033" }}
        >
          Generar mi plantilla
        </button>
      </section>

      {/* La plantilla */}
      {ebook && (
        <section id="mi-ebook" className="flex flex-col gap-6 scroll-mt-6">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Tu plantilla de ebook</h2>
            <p className="text-muted">Toca cualquier texto para cambiarlo a tu gusto ✏️</p>
          </div>

          {/* Portada */}
          <div
            className="mx-auto flex aspect-[3/4] w-full max-w-sm flex-col justify-between rounded-r-2xl rounded-l-md p-7 shadow-2xl"
            style={{
              background: ebook.modelo.portada.fondo,
              color: ebook.modelo.portada.texto,
              borderLeft: `12px solid ${ebook.modelo.portada.acento}`,
            }}
          >
            <span className="text-4xl">{ebook.modelo.emoji}</span>
            <div className="flex flex-col gap-3">
              <textarea
                aria-label="Título"
                value={ebook.titulo}
                onChange={(e) => cambiar("titulo", e.target.value)}
                rows={4}
                className={`${campo} resize-none text-2xl font-extrabold md:text-3xl leading-tight focus:text-[#1e1033]`}
              />
              <div className="h-1 w-16 rounded-full" style={{ background: ebook.modelo.portada.acento }} />
              <textarea
                aria-label="Subtítulo"
                value={ebook.subtitulo}
                onChange={(e) => cambiar("subtitulo", e.target.value)}
                rows={2}
                className={`${campo} resize-none text-base opacity-90 focus:text-[#1e1033]`}
              />
            </div>
            <input
              aria-label="Autor"
              value={ebook.autor}
              onChange={(e) => cambiar("autor", e.target.value)}
              className={`${campo} text-sm font-semibold uppercase tracking-wider focus:text-[#1e1033]`}
            />
          </div>

          {/* Páginas */}
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-4">
            <Pagina etiqueta="Introducción" color={principal}>
              <textarea
                aria-label="Introducción"
                value={ebook.introduccion}
                onChange={(e) => cambiar("introduccion", e.target.value)}
                rows={5}
                className={`${campo} resize-y text-muted`}
              />
            </Pagina>

            {ebook.capitulos.map((c, i) => (
              <Pagina key={i} etiqueta={`Capítulo ${i + 1}`} color={principal}>
                <input
                  aria-label={`Título del capítulo ${i + 1}`}
                  value={c.titulo}
                  onChange={(e) => cambiarCapitulo(i, "titulo", e.target.value)}
                  className={`${campo} text-xl font-semibold`}
                />
                <textarea
                  aria-label={`Texto del capítulo ${i + 1}`}
                  value={c.texto}
                  onChange={(e) => cambiarCapitulo(i, "texto", e.target.value)}
                  rows={3}
                  className={`${campo} resize-y text-muted`}
                />
              </Pagina>
            ))}

            <Pagina etiqueta="Cierre" color={principal}>
              <textarea
                aria-label="Cierre"
                value={ebook.cierre}
                onChange={(e) => cambiar("cierre", e.target.value)}
                rows={3}
                className={`${campo} resize-y text-muted`}
              />
            </Pagina>
          </div>
        </section>
      )}
    </div>
  );
}

function Pagina({
  etiqueta,
  color,
  children,
}: {
  etiqueta: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 shadow-sm">
      <span className="text-xs font-bold uppercase tracking-widest" style={{ color }}>
        {etiqueta}
      </span>
      {children}
    </div>
  );
}
