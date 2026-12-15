"use client";

import { useState } from "react";
import {
  ideas,
  modelos,
  palabrasPorTema,
  type Capitulo,
  type IdeaEbook,
  type ModeloPlantilla,
} from "@/content/ejemplo";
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

function mayuscula(texto: string) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Quita viñetas y números del inicio de una línea ("1.", "-", "•", "Capítulo 2:").
function limpiarLinea(linea: string) {
  return linea
    .replace(/^\s*(cap[ií]tulo\s*\d+\s*[:.-]?|\d+\s*[.)-]|[-•*])\s*/i, "")
    .trim();
}

// Convierte la idea en título + capítulos.
// - Varias líneas: la primera es el título y cada línea siguiente es un capítulo.
// - Una línea con "título: tema, tema, tema": lo de después de los dos puntos son capítulos.
// - Una línea con comas: cada parte es un capítulo.
function organizarIdea(idea: string): { titulo?: string; capitulos: string[] } {
  const lineas = idea
    .split("\n")
    .map(limpiarLinea)
    .filter((l) => l.length > 1);
  if (lineas.length >= 3) {
    return { titulo: lineas[0], capitulos: lineas.slice(1).slice(0, 10) };
  }
  const texto = lineas.join(", ");
  const dosPuntos = texto.indexOf(":");
  const titulo = dosPuntos > 0 ? texto.slice(0, dosPuntos).trim() : undefined;
  const resto = dosPuntos > 0 ? texto.slice(dosPuntos + 1) : texto;
  const partes = resto
    .split(/[,;]/)
    .map(limpiarLinea)
    .filter((l) => l.length > 1);
  if (partes.length >= 2) return { titulo, capitulos: partes.slice(0, 10) };
  return { titulo, capitulos: [] };
}

function adivinarTema(idea: string) {
  const texto = idea.toLowerCase();
  let mejor: string | null = null;
  let puntos = 0;
  for (const [tema, palabras] of Object.entries(palabrasPorTema)) {
    const p = palabras.filter((w) => texto.includes(w)).length;
    if (p > puntos) {
      puntos = p;
      mejor = tema;
    }
  }
  return mejor;
}

const campo =
  "w-full rounded-lg bg-transparent px-2 py-1 outline-none transition hover:bg-black/5 focus:bg-white focus:ring-2";

export default function Creador() {
  const { principal, secundario } = producto.colores;
  const [idea, setIdea] = useState("");
  const [temaId, setTemaId] = useState(modelos[0].id);
  const [temaElegido, setTemaElegido] = useState(false);
  const [ebook, setEbook] = useState<Ebook | null>(null);

  function generar() {
    // Si la persona no tocó una temática, la adivinamos con las palabras de su idea.
    const adivinado = temaElegido ? null : adivinarTema(idea);
    const idTema = adivinado ?? temaId;
    if (adivinado) setTemaId(adivinado);
    const modelo = modelos.find((m) => m.id === idTema) ?? modelos[0];

    const organizada = organizarIdea(idea);
    const capitulos: Capitulo[] =
      organizada.capitulos.length >= 2
        ? organizada.capitulos.map((c) => ({
            titulo: mayuscula(c),
            texto: `Escribe aquí todo sobre ${c.toLowerCase()}: explica, da ejemplos y consejos.`,
          }))
        : modelo.capitulos.map((c) => ({ ...c }));
    const titulo = organizada.titulo
      ? mayuscula(organizada.titulo)
      : organizada.capitulos.length >= 2
        ? `Mi ebook de ${modelo.tema.toLowerCase()}`
        : tituloDesdeIdea(idea, modelo);

    setEbook({
      modelo,
      titulo,
      subtitulo: modelo.subtitulo,
      autor: "Tu nombre",
      introduccion: modelo.introduccion,
      capitulos,
      cierre: modelo.cierre,
    });
    setTimeout(() => document.getElementById("mi-ebook")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function usarIdea(i: IdeaEbook) {
    setIdea(`${i.titulo}\n${i.capitulos.join("\n")}`);
    setTemaId(i.temaId);
    setTemaElegido(true);
    setEbook(null);
    document.getElementById("idea")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  const ideasDelTema = ideas.filter((i) => i.temaId === temaId);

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
          placeholder={"Por ejemplo:\nPostres saludables para vender\nIngredientes saludables\nPostres sin horno\nCómo empacarlos bonito"}
          className="w-full resize-y rounded-2xl border border-border bg-background p-5 text-base leading-relaxed outline-none focus:ring-2"
          style={{ ["--tw-ring-color" as string]: principal }}
        />

        <p className="mt-2 text-sm text-muted">
          💡 Tip: escribe el título en la primera línea y un tema por línea (o separados por comas). Yo
          los convierto en capítulos.
        </p>

        <p className="mb-3 mt-6 text-lg font-semibold">Elige la temática</p>
        <div className="flex flex-wrap gap-2">
          {modelos.map((m) => {
            const activo = m.id === temaId;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setTemaId(m.id);
                  setTemaElegido(true);
                }}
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

      {/* Ideas para inspirarse */}
      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">¿Sin ideas? Toca una para empezar</h2>
          <p className="text-muted">
            Ideas de {modelos.find((m) => m.id === temaId)?.tema.toLowerCase()}. Cambia la temática
            para ver más.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ideasDelTema.map((i) => (
            <button
              key={i.titulo}
              type="button"
              onClick={() => usarIdea(i)}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="text-lg font-semibold">{i.titulo}</span>
              <span className="text-sm text-muted">{i.capitulos.join(" · ")}</span>
              <span className="mt-1 text-sm font-semibold" style={{ color: principal }}>
                Usar esta idea →
              </span>
            </button>
          ))}
        </div>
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
