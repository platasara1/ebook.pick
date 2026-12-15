"use client";

import { useState } from "react";
import PreguntaleAClaude from "../PreguntaleAClaude";
import {
  ideas,
  modelos,
  palabrasPorTema,
  type Capitulo,
  type IdeaEbook,
  type ModeloPlantilla,
} from "@/content/ejemplo";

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
  "w-full rounded-lg bg-transparent px-2 py-1 outline-none transition hover:bg-black/5 focus:bg-white focus:ring-2 focus:ring-morado";

export default function Creador({ ideaInicial }: { ideaInicial: IdeaEbook | null }) {
  const [idea, setIdea] = useState(
    ideaInicial ? `${ideaInicial.titulo}\n${ideaInicial.capitulos.join("\n")}` : "",
  );
  const [temaId, setTemaId] = useState(ideaInicial?.temaId ?? modelos[0].id);
  const [temaElegido, setTemaElegido] = useState(Boolean(ideaInicial));
  const [ebook, setEbook] = useState<Ebook | null>(null);
  const [conClaude, setConClaude] = useState(false);
  const [errorClaude, setErrorClaude] = useState("");

  function temaParaIdea() {
    // Si la persona no tocó una temática, la adivinamos con las palabras de su idea.
    const adivinado = temaElegido ? null : adivinarTema(idea);
    if (adivinado) setTemaId(adivinado);
    return modelos.find((m) => m.id === (adivinado ?? temaId)) ?? modelos[0];
  }

  function mostrarEbook() {
    setTimeout(() => document.getElementById("mi-ebook")?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  async function crearConClaude() {
    if (idea.trim().length < 3) {
      setErrorClaude("Escribe tu idea primero para que Claude pueda armar tu ebook.");
      return;
    }
    const modelo = temaParaIdea();
    setConClaude(true);
    setErrorClaude("");
    try {
      const res = await fetch("/api/claude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ modo: "ebook", idea, tema: modelo.tema }),
      });
      const datos = await res.json();
      if (!res.ok) throw new Error(datos.error ?? "Claude no respondió.");
      setEbook({ modelo, autor: "Tu nombre", ...datos.ebook });
      mostrarEbook();
    } catch (e) {
      const mensaje = e instanceof Error ? e.message : "Claude no respondió.";
      setErrorClaude(`${mensaje} Mientras tanto, puedes usar la plantilla rápida.`);
    } finally {
      setConClaude(false);
    }
  }

  function generar() {
    // Si la persona no tocó una temática, la adivinamos con las palabras de su idea.
    const modelo = temaParaIdea();
    setErrorClaude("");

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
    mostrarEbook();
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

  const temaActual = modelos.find((m) => m.id === temaId) ?? modelos[0];

  return (
    <div className="flex flex-col gap-16">
      {/* Escribe tu idea, en una hoja de cuaderno */}
      <section className="flex flex-col gap-6">
        <div>
          <label htmlFor="idea" className="font-titulos text-2xl font-bold">
            Escribe tu idea
          </label>
          <p id="tip-idea" className="mt-1 text-muted">
            Pon el título en la primera línea y un tema por línea (o separados por comas). Cada tema
            será un capítulo.
          </p>
        </div>
        <textarea
          id="idea"
          aria-describedby="tip-idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          rows={7}
          placeholder={"Postres saludables para vender\nIngredientes saludables\nPostres sin horno\nCómo empacarlos bonito"}
          className="cuaderno w-full resize-y rounded-r-xl border border-l-0 border-border px-5 py-1 text-lg shadow-[0_2px_0_var(--border)] outline-none placeholder:text-[#a99cc0] focus:border-morado"
        />

        <fieldset>
          <legend className="mb-3 font-titulos text-lg font-bold">Temática</legend>
          <div className="flex flex-wrap gap-2">
            {modelos.map((m) => {
              const activo = m.id === temaId;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => {
                    setTemaId(m.id);
                    setTemaElegido(true);
                  }}
                  className={`rounded-full border-2 px-4 py-2 text-sm font-semibold transition ${
                    activo
                      ? "border-foreground bg-foreground text-white"
                      : "border-border text-muted hover:border-morado hover:text-foreground"
                  }`}
                >
                  {m.emoji} {m.tema}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={crearConClaude}
            disabled={conClaude}
            className="rounded-full bg-morado px-8 py-4 text-lg font-bold text-white shadow-[0_6px_0_#4C1D95] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#4C1D95] disabled:translate-y-0.5 disabled:opacity-70"
          >
            {conClaude ? "Claude está escribiendo tu ebook…" : "Crear con Claude ✨"}
          </button>
          <button
            type="button"
            onClick={generar}
            disabled={conClaude}
            className="rounded-full border-2 border-foreground px-6 py-3.5 font-bold hover:bg-foreground hover:text-white disabled:opacity-40"
          >
            Generar mi plantilla
          </button>
        </div>
        {errorClaude && (
          <p role="alert" className="rounded-2xl bg-amarillo/30 px-4 py-3 text-foreground">
            {errorClaude}
          </p>
        )}
      </section>

      {/* Ideas para inspirarse, como una lista de lecturas */}
      <section className="rounded-[2rem] bg-card px-5 py-8 md:px-10 md:py-10">
        <h2 className="text-2xl font-extrabold md:text-3xl">¿Sin ideas? Elige una</h2>
        <p className="mt-1 text-muted">
          Ideas de {temaActual.tema.toLowerCase()}. Cambia la temática para ver otras.
        </p>
        <ul className="mt-6 divide-y divide-border">
          {ideasDelTema.map((i) => (
            <li key={i.titulo}>
              <button
                type="button"
                onClick={() => usarIdea(i)}
                className="group flex w-full flex-col gap-1 py-4 text-left sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="flex-1">
                  <span className="block font-titulos text-lg font-bold group-hover:text-morado">
                    {i.titulo}
                  </span>
                  <span className="block text-sm text-muted">{i.capitulos.join(", ")}</span>
                </span>
                <span className="mt-2 shrink-0 self-start rounded-full border-2 border-foreground px-4 py-1.5 text-sm font-semibold group-hover:bg-foreground group-hover:text-white sm:mt-0 sm:self-center">
                  Usar idea
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* La plantilla */}
      {ebook && (
        <section id="mi-ebook" className="flex scroll-mt-6 flex-col gap-8">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">Tu plantilla de ebook</h2>
            <p className="mt-1 text-muted">Toca cualquier texto para cambiarlo a tu gusto.</p>
          </div>

          <div className="grid items-start gap-8 md:grid-cols-[minmax(0,20rem)_1fr]">
            {/* Portada */}
            <div
              className="mx-auto flex aspect-[3/4] w-full max-w-xs flex-col justify-between rounded-l-[4px] rounded-r-xl p-6 shadow-[10px_12px_0_var(--lila)] md:sticky md:top-6"
              style={{
                background: ebook.modelo.portada.fondo,
                color: ebook.modelo.portada.texto,
                borderLeft: `12px solid ${ebook.modelo.portada.acento}`,
              }}
            >
              <span className="text-4xl" aria-hidden="true">
                {ebook.modelo.emoji}
              </span>
              <div className="flex flex-col gap-3">
                <textarea
                  aria-label="Título"
                  value={ebook.titulo}
                  onChange={(e) => cambiar("titulo", e.target.value)}
                  rows={4}
                  className={`${campo} resize-none font-titulos text-2xl font-extrabold leading-tight focus:text-[#1e1033]`}
                />
                <div className="h-1 w-14 rounded-full" style={{ background: ebook.modelo.portada.acento }} />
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
                className={`${campo} text-sm font-semibold focus:text-[#1e1033]`}
              />
            </div>

            {/* Páginas */}
            <div className="flex flex-col gap-5">
              <Pagina etiqueta="Introducción" numero={1}>
                <textarea
                  aria-label="Introducción"
                  value={ebook.introduccion}
                  onChange={(e) => cambiar("introduccion", e.target.value)}
                  rows={3}
                  className={`${campo} resize-y text-muted`}
                />
              </Pagina>

              {ebook.capitulos.map((c, i) => (
                <Pagina key={i} etiqueta={`Capítulo ${i + 1}`} numero={i + 2}>
                  <input
                    aria-label={`Título del capítulo ${i + 1}`}
                    value={c.titulo}
                    onChange={(e) => cambiarCapitulo(i, "titulo", e.target.value)}
                    className={`${campo} font-titulos text-xl font-bold`}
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

              <Pagina etiqueta="Cierre" numero={ebook.capitulos.length + 2}>
                <textarea
                  aria-label="Cierre"
                  value={ebook.cierre}
                  onChange={(e) => cambiar("cierre", e.target.value)}
                  rows={3}
                  className={`${campo} resize-y text-muted`}
                />
              </Pagina>
            </div>
          </div>
        </section>
      )}

      <PreguntaleAClaude ebook={ebook ? ebookComoTexto(ebook) : undefined} />
    </div>
  );
}

function ebookComoTexto(e: Ebook) {
  return [
    `Título: ${e.titulo}`,
    `Subtítulo: ${e.subtitulo}`,
    `Temática: ${e.modelo.tema}`,
    `Introducción: ${e.introduccion}`,
    ...e.capitulos.map((c, i) => `Capítulo ${i + 1}: ${c.titulo} — ${c.texto}`),
    `Cierre: ${e.cierre}`,
  ].join("\n");
}

// Una página del ebook: papel blanco con su número abajo, como un libro de verdad.
function Pagina({
  etiqueta,
  numero,
  children,
}: {
  etiqueta: string;
  numero: number;
  children: React.ReactNode;
}) {
  return (
    <article className="flex flex-col gap-1 rounded-sm border border-border bg-white px-5 pb-3 pt-5 shadow-[4px_4px_0_var(--lila)]">
      <span className="px-2 text-sm font-semibold text-morado">{etiqueta}</span>
      {children}
      <span className="self-end px-2 pt-1 text-xs text-muted">{numero}</span>
    </article>
  );
}
