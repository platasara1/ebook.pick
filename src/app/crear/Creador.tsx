"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ideas,
  modelos,
  palabrasPorTema,
  type Capitulo,
  type IdeaEbook,
  type ModeloPlantilla,
} from "@/content/ejemplo";
import { leerDocumento } from "./leerDocumento";
import { guardarEbook } from "./acciones";
import type { DatosEbook, EbookGuardado } from "./guardado";
import BarraTexto from "./BarraTexto";
import { medir } from "@/lib/medir";
import BotonPublicar from "./BotonPublicar";
import Personalizar from "./Personalizar";
import {
  disenos,
  MiniPortada,
  Paginas,
  Portada,
  EstiloContext,
  estiloInicial,
  type DisenoId,
  type Ebook,
  type ElementoEstilo,
  type Estilo,
  type ParteConImagen,
} from "./Plantilla";

function tituloDesdeIdea(idea: string, modelo: ModeloPlantilla) {
  const limpia = idea.trim().replace(/\s+/g, " ");
  if (!limpia) return `Mi ebook de ${modelo.tema.toLowerCase()}`;
  const corta =
    limpia.length > 60 ? `${limpia.slice(0, 57).trimEnd()}…` : limpia;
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

// Las palabras del título (primera línea) valen el doble, porque dicen de qué es el ebook.
function adivinarTema(idea: string) {
  const texto = idea.toLowerCase();
  const titulo = texto.split("\n")[0];
  let mejor: string | null = null;
  let puntos = 0;
  for (const [tema, palabras] of Object.entries(palabrasPorTema)) {
    const p =
      palabras.filter((w) => texto.includes(w)).length +
      palabras.filter((w) => titulo.includes(w)).length;
    if (p > puntos) {
      puntos = p;
      mejor = tema;
    }
  }
  return mejor;
}

// Arma el ebook a partir de la idea y la temática (sin botón: se llama mientras la persona escribe).
function armarEbook(idea: string, modelo: ModeloPlantilla): Ebook {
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
  return {
    modelo,
    titulo,
    subtitulo: modelo.subtitulo,
    autor: "Tu nombre",
    introduccion: modelo.introduccion,
    capitulos,
    cierre: modelo.cierre,
  };
}

// Al agregar una página en el medio, los estilos de las que siguen se corren un lugar hacia adelante.
function abrirEspacio<T>(datos: Record<string, T>, desde: number) {
  const nuevos: Record<string, T> = {};
  for (const [clave, valor] of Object.entries(datos)) {
    const m = clave.match(/^((?:etq:)?cap:)(\d+)(.*)$/);
    const n = m ? Number(m[2]) : -1;
    nuevos[m && n >= desde ? `${m[1]}${n + 1}${m[3]}` : clave] = valor;
  }
  return nuevos;
}

// Al quitar un capítulo, los estilos de los que siguen se corren un lugar.
function correrCapitulos<T>(datos: Record<string, T>, quitado: number) {
  const nuevos: Record<string, T> = {};
  for (const [clave, valor] of Object.entries(datos)) {
    const m = clave.match(/^((?:etq:)?cap:)(\d+)(.*)$/);
    if (!m) {
      nuevos[clave] = valor;
      continue;
    }
    const n = Number(m[2]);
    if (n === quitado) continue;
    nuevos[n > quitado ? `${m[1]}${n - 1}${m[3]}` : clave] = valor;
  }
  return nuevos;
}

const textoDeIdea = (i: IdeaEbook) => `${i.titulo}\n${i.capitulos.join("\n")}`;
const modeloPorId = (id: string) =>
  modelos.find((m) => m.id === id) ?? modelos[0];

export default function Creador({
  ideaInicial,
  guardado = null,
}: {
  ideaInicial: IdeaEbook | null;
  guardado?: EbookGuardado | null;
}) {
  // Si abre un ebook de "Mis ebooks", empezamos con todo lo que había guardado.
  const g = guardado?.datos;
  const [idea, setIdea] = useState(
    g?.idea ?? (ideaInicial ? textoDeIdea(ideaInicial) : ""),
  );
  const [temaId, setTemaId] = useState(
    g?.temaId ?? ideaInicial?.temaId ?? modelos[0].id,
  );
  const [temaElegido, setTemaElegido] = useState(Boolean(g || ideaInicial));
  const [ebook, setEbook] = useState<Ebook | null>(() =>
    g
      ? g.ebook
      : ideaInicial
        ? armarEbook(textoDeIdea(ideaInicial), modeloPorId(ideaInicial.temaId))
        : null,
  );
  const espera = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [diseno, setDiseno] = useState<DisenoId>(g?.diseno ?? "clasico");
  // La imagen de portada se queda solo en este navegador (no se sube a ningún lado).
  const [imagen, setImagen] = useState<string | null>(null);

  function elegirImagen(archivo: File | undefined) {
    if (!archivo || !archivo.type.startsWith("image/")) return;
    if (imagen) URL.revokeObjectURL(imagen);
    setImagen(URL.createObjectURL(archivo));
  }

  function quitarImagen() {
    if (imagen) URL.revokeObjectURL(imagen);
    setImagen(null);
  }

  // Vuelve a armar la plantilla. Si la persona no eligió temática, la adivinamos por las palabras.
  function construir(texto: string, tema: string, elegido: boolean) {
    if (texto.trim().length < 3) {
      // Sin idea pero con temática elegida: plantilla de ejemplo con lo que podría ir en cada parte.
      setEbook(elegido ? armarEbook("", modeloPorId(tema)) : null);
      return;
    }
    const adivinado = elegido ? null : adivinarTema(texto);
    if (adivinado) setTemaId(adivinado);
    setEbook(armarEbook(texto, modeloPorId(adivinado ?? tema)));
    contarEbookNuevo("escribiendo");
  }

  // Contamos una vez por visita que alguien convirtió su idea en un ebook (la acción principal).
  const contado = useRef(false);
  function contarEbookNuevo(como: string) {
    if (contado.current || guardado) return;
    contado.current = true;
    medir("ebook_generado", { como });
  }
  useEffect(() => {
    if (ideaInicial && !guardado) contarEbookNuevo("idea");
    // Solo al abrir la pantalla con una idea de la repisa.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Mientras escribe, esperamos un momentito a que pare para no rearmar en cada letra.
  function escribir(texto: string) {
    setIdea(texto);
    if (espera.current) clearTimeout(espera.current);
    espera.current = setTimeout(
      () => construir(texto, temaId, temaElegido),
      400,
    );
  }

  // Botón "Generar ebook con tu idea": arma la plantilla ya mismo y lleva a verla.
  function generarAhora() {
    if (idea.trim().length < 3 && !temaElegido) {
      document.getElementById("idea")?.focus();
      return;
    }
    if (espera.current) clearTimeout(espera.current);
    construir(idea, temaId, temaElegido);
    setTimeout(
      () =>
        document
          .getElementById("mi-ebook")
          ?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  }

  function elegirTema(id: string) {
    setColores({});
    setTemaId(id);
    setTemaElegido(true);
    construir(idea, id, true);
  }

  function usarIdea(i: IdeaEbook) {
    setColores({});
    const texto = textoDeIdea(i);
    setIdea(texto);
    setTemaId(i.temaId);
    setTemaElegido(true);
    construir(texto, i.temaId, true);
    setTimeout(
      () =>
        document
          .getElementById("mi-ebook")
          ?.scrollIntoView({ behavior: "smooth" }),
      50,
    );
  }

  // Subir un documento (PDF, Word o texto): lo leemos aquí mismo en el navegador y llenamos el ebook.
  const [leyendo, setLeyendo] = useState(false);
  const [errorDoc, setErrorDoc] = useState<string | null>(null);

  async function subirDocumento(archivo: File | undefined) {
    if (!archivo) return;
    setErrorDoc(null);
    setLeyendo(true);
    try {
      const doc = await leerDocumento(archivo);
      const adivinado = temaElegido
        ? null
        : adivinarTema(`${doc.titulo}\n${doc.textoCompleto}`);
      const tema = adivinado ?? temaId;
      const modelo = modeloPorId(tema);
      if (espera.current) clearTimeout(espera.current);
      setTemaId(tema);
      setIdea([doc.titulo, ...doc.capitulos.map((c) => c.titulo)].join("\n"));
      setEbook({
        modelo,
        titulo: doc.titulo,
        subtitulo: modelo.subtitulo,
        autor: "Tu nombre",
        introduccion: doc.introduccion || modelo.introduccion,
        capitulos: doc.capitulos.length
          ? doc.capitulos
          : modelo.capitulos.map((c) => ({ ...c })),
        cierre: doc.cierre || modelo.cierre,
      });
      setTimeout(
        () =>
          document
            .getElementById("mi-ebook")
            ?.scrollIntoView({ behavior: "smooth" }),
        50,
      );
    } catch (e) {
      setErrorDoc(
        e instanceof Error
          ? e.message
          : "No pudimos leer ese archivo. Prueba con otro.",
      );
    } finally {
      setLeyendo(false);
    }
  }

  function agregarCapitulo() {
    setEbook((e) =>
      e
        ? {
            ...e,
            capitulos: [
              ...e.capitulos,
              {
                titulo: "Nuevo capítulo",
                texto: "Escribe aquí lo que vas a contar en este capítulo.",
              },
            ],
          }
        : e,
    );
  }

  // Agrega una página en blanco justo después de la página "despues" (-1 = después de la introducción).
  function agregarPagina(despues: number) {
    const lugar = despues + 1;
    setElementos((e) => abrirEspacio(e, lugar));
    setTextos((t) => abrirEspacio(t, lugar));
    setSeleccion(null);
    setEbook((e) => {
      if (!e) return e;
      const capitulos = [...e.capitulos];
      capitulos.splice(lugar, 0, {
        titulo: "",
        texto: "Sigue escribiendo aquí…",
        extra: true,
      });
      return { ...e, capitulos };
    });
  }

  function quitarCapitulo(i: number) {
    setElementos((e) => correrCapitulos(e, i));
    setTextos((t) => correrCapitulos(t, i));
    setSeleccion(null);
    setEbook((e) => {
      if (!e) return e;
      const img = e.capitulos[i]?.imagen;
      if (img) URL.revokeObjectURL(img);
      return { ...e, capitulos: e.capitulos.filter((_, j) => j !== i) };
    });
  }

  // Las imágenes de las páginas también se quedan solo en este navegador.
  function cambiarImagen(parte: ParteConImagen, archivo: File | null) {
    if (archivo && !archivo.type.startsWith("image/")) return;
    const nueva = archivo ? URL.createObjectURL(archivo) : undefined;
    setEbook((e) => {
      if (!e) return e;
      if (parte === "intro" || parte === "cierre") {
        const clave = parte === "intro" ? "imagenIntro" : "imagenCierre";
        if (e[clave]) URL.revokeObjectURL(e[clave]);
        return { ...e, [clave]: nueva };
      }
      return {
        ...e,
        capitulos: e.capitulos.map((c, j) => {
          if (j !== parte) return c;
          if (c.imagen) URL.revokeObjectURL(c.imagen);
          return { ...c, imagen: nueva };
        }),
      };
    });
  }

  // Personalización estilo Canva. Se guarda aparte para que no se borre mientras escribes.
  const [estilo, setEstilo] = useState<Estilo>(g?.estilo ?? estiloInicial);
  const [colores, setColores] = useState<Partial<ModeloPlantilla["portada"]>>(
    g?.colores ?? {},
  );

  // Cada texto puede tener su propio estilo y los textos pequeños (como "Capítulo 1") se pueden cambiar.
  const [elementos, setElementos] = useState<Record<string, ElementoEstilo>>(
    g?.elementos ?? {},
  );
  const [textos, setTextos] = useState<Record<string, string>>(g?.textos ?? {});

  // Guardar en "Mis ebooks" (Supabase). Las imágenes todavía no se guardan: solo viven en este navegador.
  const [ebookId, setEbookId] = useState<string | null>(guardado?.id ?? null);
  const [guardando, setGuardando] = useState<
    "no" | "guardando" | "listo" | "error"
  >("no");
  const [errorGuardar, setErrorGuardar] = useState("");

  async function guardar() {
    if (!ebook) return;
    setGuardando("guardando");
    const sinImagenes: Ebook = {
      ...ebook,
      imagenIntro: undefined,
      imagenCierre: undefined,
      capitulos: ebook.capitulos.map((c) => ({ ...c, imagen: undefined })),
    };
    const datos: DatosEbook = JSON.parse(
      JSON.stringify({
        idea,
        temaId,
        ebook: sinImagenes,
        diseno,
        estilo,
        colores,
        elementos,
        textos,
      }),
    );
    try {
      const r = await guardarEbook(ebookId, datos);
      if ("error" in r) throw new Error(r.error);
      medir("ebook_guardado", { nuevo: !ebookId, diseno });
      setEbookId(r.id);
      setGuardando("listo");
      // La dirección cambia a la de este ebook, para poder volver a abrirlo.
      window.history.replaceState(null, "", `/crear/ebook/${r.id}`);
    } catch (e) {
      setErrorGuardar(
        e instanceof Error && e.message.startsWith("No pudimos")
          ? e.message
          : "No pudimos guardar tu ebook. Revisa que sigas con tu cuenta abierta e inténtalo otra vez.",
      );
      setGuardando("error");
    }
  }
  const [seleccion, setSeleccion] = useState<{
    clave: string;
    nombre: string;
  } | null>(null);

  function restablecer() {
    setEstilo(estiloInicial);
    setColores({});
    setElementos({});
  }

  const contexto: Estilo = {
    ...estilo,
    elementos,
    textos,
    cambiarTexto: (clave, valor) =>
      setTextos((t) => ({ ...t, [clave]: valor })),
    seleccionar: (clave, nombre) => setSeleccion({ clave, nombre }),
    seleccionado: seleccion?.clave ?? null,
  };

  // Descargar: mostramos solo el ebook y abrimos "Imprimir", donde se elige "Guardar como PDF".
  const [imprimiendo, setImprimiendo] = useState(false);

  function descargar() {
    if (!ebook) return;
    const tituloAntes = document.title;
    document.title = ebook.titulo.trim() || "Mi ebook";
    setImprimiendo(true);
    const terminar = () => {
      document.title = tituloAntes;
      setImprimiendo(false);
    };
    window.addEventListener("afterprint", terminar, { once: true });
    setTimeout(async () => {
      await document.fonts?.ready;
      window.print();
    }, 300);
  }

  const todasDelTema = ideas.filter((i) => i.temaId === temaId);

  // Cuáles ideas se ven y en qué orden. Se mezcla solo en el navegador (después de
  // cargar) para que la página del servidor y la del navegador coincidan.
  const [ordenIdeas, setOrdenIdeas] = useState<string[] | null>(null);

  function mezclarIdeas(evitar: string[] = []) {
    const titulos = todasDelTema.map((i) => i.titulo);
    // Primero las que no se estaban viendo, para que "Ver otras ideas" sí cambie.
    const nuevas = titulos.filter((t) => !evitar.includes(t));
    const vistas = titulos.filter((t) => evitar.includes(t));
    const mezclar = (lista: string[]) => {
      const copia = [...lista];
      for (let k = copia.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [copia[k], copia[j]] = [copia[j], copia[k]];
      }
      return copia;
    };
    setOrdenIdeas([...mezclar(nuevas), ...mezclar(vistas)].slice(0, 4));
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    mezclarIdeas();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [temaId]);

  const ideasDelTema = (
    ordenIdeas
      ? ordenIdeas.map((t) => todasDelTema.find((i) => i.titulo === t))
      : todasDelTema.slice(0, 4)
  ).filter((i): i is (typeof todasDelTema)[number] => Boolean(i));

  function cambiar<K extends keyof Ebook>(clave: K, valor: Ebook[K]) {
    setEbook((e) => (e ? { ...e, [clave]: valor } : e));
  }

  function cambiarCapitulo(i: number, clave: keyof Capitulo, valor: string) {
    setEbook((e) =>
      e
        ? {
            ...e,
            capitulos: e.capitulos.map((c, j) =>
              j === i ? { ...c, [clave]: valor } : c,
            ),
          }
        : e,
    );
  }

  // La plantilla es de ejemplo cuando todavía no hay idea escrita.
  const esEjemplo = Boolean(ebook) && idea.trim().length < 3;
  const temaActual = modelos.find((m) => m.id === temaId) ?? modelos[0];
  // El ebook con los colores que la persona eligió encima de los de la temática.
  const vista: Ebook | null = ebook
    ? {
        ...ebook,
        modelo: {
          ...ebook.modelo,
          portada: { ...ebook.modelo.portada, ...colores },
        },
      }
    : null;

  return (
    <div className={`flex flex-col gap-16 ${seleccion ? "pb-64" : ""}`}>
      {/* Al editar un ebook guardado vamos directo a la plantilla */}
      {!guardado && (
        <>
          {/* Escribe tu idea, en una hoja de cuaderno */}
          <section className="flex flex-col gap-6">
            <div>
              <label
                htmlFor="idea"
                className="flex items-baseline gap-3 font-elegante text-[1.75rem]"
              >
                <span
                  className="font-mano text-4xl leading-none text-morado"
                  aria-hidden="true"
                >
                  1.
                </span>
                Escribe tu idea
              </label>
              <p id="tip-idea" className="mt-1 text-muted">
                Pon el título en la primera línea y un tema por línea (o
                separados por comas). Cada tema será un capítulo.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-3">
                <label
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-dashed border-morado/50 bg-white/70 px-5 py-2.5 font-semibold text-morado transition hover:border-morado focus-within:outline focus-within:outline-3 focus-within:outline-amarillo ${leyendo ? "pointer-events-none opacity-60" : ""}`}
                >
                  📄 {leyendo ? "Leyendo tu documento…" : "Subir documento"}
                  <input
                    type="file"
                    accept=".pdf,.docx,.txt,.md,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    className="sr-only"
                    disabled={leyendo}
                    onChange={(e) => {
                      subirDocumento(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                </label>
                <span className="text-sm text-muted">
                  ¿Ya lo tienes escrito? Sube tu PDF, Word o texto y lo llenamos
                  solo.
                </span>
              </div>
              {errorDoc && (
                <p
                  role="alert"
                  className="text-sm font-semibold text-[#b0475f]"
                >
                  {errorDoc}
                </p>
              )}
            </div>
            <textarea
              id="idea"
              aria-describedby="tip-idea"
              value={idea}
              onChange={(e) => escribir(e.target.value)}
              rows={7}
              placeholder={
                "Postres saludables para vender\nIngredientes saludables\nPostres sin horno\nCómo empacarlos bonito"
              }
              className="cuaderno w-full resize-y rounded-r-xl border border-l-0 border-border px-5 py-1 text-lg shadow-[0_2px_0_var(--border)] outline-none placeholder:text-[#b8adbf] focus:border-morado"
            />

            <fieldset>
              <legend className="mb-4 flex items-baseline gap-3 font-elegante text-[1.75rem]">
                <span
                  className="font-mano text-4xl leading-none text-morado"
                  aria-hidden="true"
                >
                  2.
                </span>
                Elige la temática
              </legend>
              <div className="flex flex-wrap gap-2">
                {modelos.map((m) => {
                  const activo = m.id === temaId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={activo}
                      onClick={() => elegirTema(m.id)}
                      className={`rounded-full border-[1.5px] px-4 py-2 text-sm font-semibold transition ${
                        activo
                          ? "border-morado bg-morado text-white"
                          : "border-border bg-white/70 text-muted hover:border-morado hover:text-foreground"
                      }`}
                    >
                      {m.emoji} {m.tema}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="flex items-baseline gap-3 font-elegante text-[1.75rem]">
                <span
                  className="font-mano text-4xl leading-none text-morado"
                  aria-hidden="true"
                >
                  3.
                </span>
                Elige el diseño
              </legend>
              <p className="mb-3 text-sm text-muted">
                Los colores son los de tu temática. Elige cómo se acomoda tu
                ebook (puedes cambiarlo después).
              </p>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {disenos.map((d) => {
                  const activo = d.id === diseno;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      aria-pressed={activo}
                      onClick={() => setDiseno(d.id)}
                      title={d.descripcion}
                      className={`flex flex-col items-center gap-2 rounded-2xl border-[1.5px] p-2 text-sm font-semibold transition ${
                        activo
                          ? "border-morado bg-white text-foreground shadow-[0_10px_24px_-14px_rgba(94,76,133,0.6)]"
                          : "border-transparent text-muted hover:border-border hover:bg-white/60 hover:text-foreground"
                      }`}
                    >
                      <MiniPortada diseno={d.id} portada={temaActual.portada} />
                      {d.nombre}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col items-start gap-3">
              <button
                type="button"
                onClick={generarAhora}
                className="boton-principal text-lg"
              >
                Genera ebook ✦
              </button>
              <p role="status" className="font-mano text-xl text-morado">
                {esEjemplo
                  ? `Abajo tienes una plantilla de ejemplo de ${temaActual.tema.toLowerCase()}. Escribe tu idea para hacerla tuya.`
                  : ebook
                    ? "Tu plantilla también se arma sola mientras escribes."
                    : idea.trim().length > 0 && idea.trim().length < 3
                      ? "Escribe un poquito más de tu idea."
                      : "Escribe tu idea arriba y tócalo, o mira cómo se arma sola."}
              </p>
            </div>
          </section>
        </>
      )}

      {/* La plantilla */}
      {vista && (
        <EstiloContext.Provider value={contexto}>
          <section id="mi-ebook" className="flex scroll-mt-6 flex-col gap-8">
            <div>
              <h2 className="text-[2.2rem] leading-tight md:text-5xl">
                Tu plantilla de ebook
              </h2>
              <p className="mt-1 text-muted">
                {esEjemplo
                  ? `Ejemplo de ${temaActual.tema.toLowerCase()}: cada parte te dice qué podrías escribir. Toca cualquier texto para cambiarlo.`
                  : "Se arma sola con tu idea. Toca cualquier texto para cambiarlo a tu gusto."}{" "}
                Al tocar un texto aparece abajo una barra para cambiarle la
                letra, el tamaño y el color. En cada página puedes agregar una
                imagen, y al final de los capítulos puedes sumar más.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Cambiar diseño"
              className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              {disenos.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="radio"
                  aria-checked={d.id === diseno}
                  onClick={() => setDiseno(d.id)}
                  className={`shrink-0 rounded-full border-[1.5px] px-4 py-1.5 text-sm font-semibold transition ${
                    d.id === diseno
                      ? "border-morado bg-morado text-white"
                      : "border-border bg-white/70 text-muted hover:border-morado hover:text-foreground"
                  }`}
                >
                  {d.nombre}
                </button>
              ))}
            </div>

            <Personalizar
              estilo={estilo}
              setEstilo={setEstilo}
              colores={vista.modelo.portada}
              setColores={(c) => setColores((antes) => ({ ...antes, ...c }))}
              restablecer={restablecer}
            />

            <div className="grid items-start gap-8 md:grid-cols-[minmax(0,20rem)_1fr]">
              <div className="flex flex-col gap-4 md:sticky md:top-6">
                <Portada
                  ebook={vista}
                  diseno={diseno}
                  cambiar={cambiar}
                  imagen={imagen}
                />
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <label className="boton-principal cursor-pointer px-5 py-2.5 text-sm focus-within:outline focus-within:outline-3 focus-within:outline-amarillo">
                    📷 {imagen ? "Cambiar imagen" : "Agregar imagen"}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        elegirImagen(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                    />
                  </label>
                  {imagen && (
                    <button
                      type="button"
                      onClick={quitarImagen}
                      className="rounded-full border-2 border-border px-4 py-2 text-sm font-semibold text-muted hover:border-morado hover:text-foreground"
                    >
                      Quitar imagen
                    </button>
                  )}
                </div>
              </div>
              <Paginas
                ebook={vista}
                diseno={diseno}
                cambiar={cambiar}
                cambiarCapitulo={cambiarCapitulo}
                agregarCapitulo={agregarCapitulo}
                agregarPagina={agregarPagina}
                quitarCapitulo={quitarCapitulo}
                cambiarImagen={cambiarImagen}
              />
            </div>

            <div className="flex flex-col items-center gap-2 rounded-[2rem] bg-[#f6dccb] px-5 py-8 text-center">
              <h3 className="text-2xl md:text-3xl">¿Te gusta cómo quedó?</h3>
              <p className="max-w-md text-muted">
                Guárdalo en tu cuenta para seguir otro día, o descárgalo en PDF
                (en la ventana elige <strong>Guardar como PDF</strong>).
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={guardar}
                  disabled={guardando === "guardando"}
                  className="boton-principal text-lg disabled:opacity-60"
                >
                  {guardando === "guardando"
                    ? "Guardando…"
                    : ebookId
                      ? "Guardar cambios 💾"
                      : "Guardar en Mis ebooks 💾"}
                </button>
                <button
                  type="button"
                  onClick={descargar}
                  className="rounded-full border-[1.5px] border-foreground bg-white px-6 py-3 text-lg font-semibold transition hover:bg-foreground hover:text-white"
                >
                  Descargar PDF ⬇
                </button>
              </div>
              <p role="status" className="min-h-6 text-sm">
                {guardando === "listo" && (
                  <span className="font-semibold text-morado">
                    ¡Guardado! Lo encuentras en{" "}
                    <a href="/mis-ebooks" className="underline">
                      Mis ebooks
                    </a>
                    .
                  </span>
                )}
                {guardando === "error" && (
                  <span className="font-semibold text-[#b3261e]">
                    {errorGuardar}
                  </span>
                )}
              </p>
              {ebookId && (
                <div className="flex flex-col items-center gap-1">
                  <p className="max-w-md text-sm text-muted">
                    ¿Quieres que otras personas lo lean? Publícalo en Leer.
                  </p>
                  <BotonPublicar
                    key={ebookId}
                    id={ebookId}
                    publicado={guardado?.id === ebookId && guardado.publicado}
                    autor={guardado?.id === ebookId ? guardado.autor : null}
                  />
                </div>
              )}
              {(imagen ||
                ebook?.imagenIntro ||
                ebook?.imagenCierre ||
                ebook?.capitulos.some((c) => c.imagen)) && (
                <p className="max-w-md text-xs text-muted">
                  Las fotos todavía no se guardan: solo el texto, los colores y
                  el diseño.
                </p>
              )}
            </div>
          </section>
        </EstiloContext.Provider>
      )}

      {seleccion && vista && !imprimiendo && (
        <BarraTexto
          clave={seleccion.clave}
          nombre={seleccion.nombre}
          valor={elementos[seleccion.clave] ?? {}}
          cambiar={(e) =>
            setElementos((antes) => {
              const nuevos = { ...antes };
              if (e) nuevos[seleccion.clave] = e;
              else delete nuevos[seleccion.clave];
              return nuevos;
            })
          }
          cerrar={() => setSeleccion(null)}
        />
      )}

      {imprimiendo &&
        vista &&
        createPortal(
          <div id="para-imprimir">
            <EstiloContext.Provider
              value={{ ...contexto, seleccionado: null, soloLectura: true }}
            >
              <div className="hoja-portada">
                <Portada
                  ebook={vista}
                  diseno={diseno}
                  cambiar={cambiar}
                  imagen={imagen}
                />
              </div>
              <Paginas
                ebook={vista}
                diseno={diseno}
                cambiar={cambiar}
                cambiarCapitulo={cambiarCapitulo}
                agregarCapitulo={agregarCapitulo}
                agregarPagina={agregarPagina}
                quitarCapitulo={quitarCapitulo}
                cambiarImagen={cambiarImagen}
              />
            </EstiloContext.Provider>
          </div>,
          document.body,
        )}

      {!guardado && (
        <>
          {/* Ideas para inspirarse, como una lista de lecturas */}
          <section className="rounded-[2.5rem] bg-lila px-5 py-9 md:px-10 md:py-12">
            <h2 className="text-[1.9rem] leading-tight md:text-4xl">
              ¿Sin ideas? Elige una
            </h2>
            <p className="mt-1 text-muted">
              Ideas de {temaActual.tema.toLowerCase()}. Cambia la temática para
              ver otras.
            </p>
            <ul className="mt-6 divide-y divide-[#ddd0e6]">
              {ideasDelTema.map((i) => (
                <li key={i.titulo}>
                  <button
                    type="button"
                    onClick={() => usarIdea(i)}
                    className="group flex w-full flex-col gap-1 py-4 text-left sm:flex-row sm:items-center sm:gap-6"
                  >
                    <span className="flex-1">
                      <span className="block font-elegante text-xl group-hover:text-morado">
                        {i.titulo}
                      </span>
                      <span className="block text-sm text-muted">
                        {i.capitulos.join(", ")}
                      </span>
                    </span>
                    <span className="mt-2 shrink-0 self-start rounded-full border-[1.5px] border-morado px-4 py-1.5 text-sm font-semibold text-morado transition group-hover:bg-morado group-hover:text-white sm:mt-0 sm:self-center">
                      Usar idea
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {todasDelTema.length > 4 && (
              <button
                type="button"
                onClick={() => mezclarIdeas(ideasDelTema.map((i) => i.titulo))}
                className="mt-4 rounded-full px-4 py-2 text-sm font-semibold text-morado underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-morado"
              >
                Ver otras ideas
              </button>
            )}
          </section>
        </>
      )}
    </div>
  );
}
