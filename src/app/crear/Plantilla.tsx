import type { Capitulo, ModeloPlantilla } from "@/content/ejemplo";

// Diseños de plantilla: todos usan los colores de la temática (morado y amarillo),
// lo que cambia es cómo se acomodan la portada, el título y las páginas.

export type Ebook = {
  modelo: ModeloPlantilla;
  titulo: string;
  subtitulo: string;
  autor: string;
  introduccion: string;
  capitulos: Capitulo[];
  cierre: string;
};

export type DisenoId =
  | "clasico"
  | "minimalista"
  | "revista"
  | "cuaderno"
  | "elegante"
  | "bloques"
  | "divertido";

export const disenos: { id: DisenoId; nombre: string; descripcion: string }[] = [
  { id: "clasico", nombre: "Clásico", descripcion: "Lomo de color y título grande" },
  { id: "minimalista", nombre: "Minimalista", descripcion: "Mucho aire y letras pequeñas" },
  { id: "revista", nombre: "Revista", descripcion: "Título gigante y números grandes" },
  { id: "cuaderno", nombre: "Cuaderno", descripcion: "Espiral, cinta y hojas con renglones" },
  { id: "elegante", nombre: "Elegante", descripcion: "Marco doble y letra clásica" },
  { id: "bloques", nombre: "Bloques", descripcion: "Formas geométricas y modernas" },
  { id: "divertido", nombre: "Divertido", descripcion: "Stickers, puntos y etiquetas" },
];

type Cambiar = <K extends keyof Ebook>(clave: K, valor: Ebook[K]) => void;
type CambiarCapitulo = (i: number, clave: keyof Capitulo, valor: string) => void;

const campo =
  "w-full rounded-lg bg-transparent px-2 py-1 outline-none transition hover:bg-black/5 focus:bg-white focus:text-[#3a3142] focus:ring-2 focus:ring-morado";

const portadaBase =
  "relative mx-auto flex aspect-[3/4] w-full max-w-xs flex-col overflow-hidden shadow-[10px_12px_0_var(--lila)] md:sticky md:top-6";

// ---------- Portadas ----------

export function Portada({
  ebook,
  diseno,
  cambiar,
}: {
  ebook: Ebook;
  diseno: DisenoId;
  cambiar: Cambiar;
}) {
  const { fondo, acento, texto } = ebook.modelo.portada;

  const titulo = (clase: string, rows = 4) => (
    <textarea
      aria-label="Título"
      value={ebook.titulo}
      onChange={(e) => cambiar("titulo", e.target.value)}
      rows={rows}
      className={`${campo} resize-none ${clase}`}
    />
  );
  const subtitulo = (clase: string, rows = 2) => (
    <textarea
      aria-label="Subtítulo"
      value={ebook.subtitulo}
      onChange={(e) => cambiar("subtitulo", e.target.value)}
      rows={rows}
      className={`${campo} resize-none ${clase}`}
    />
  );
  const autor = (clase: string) => (
    <input
      aria-label="Autor"
      value={ebook.autor}
      onChange={(e) => cambiar("autor", e.target.value)}
      className={`${campo} ${clase}`}
    />
  );

  switch (diseno) {
    case "minimalista":
      return (
        <div
          className={`${portadaBase} items-center justify-between rounded-md px-7 py-8 text-center`}
          style={{ background: fondo, color: texto }}
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.35em] opacity-70">
            {ebook.modelo.tema}
          </span>
          <div className="flex w-full flex-col items-center gap-4">
            {titulo("text-center text-xl font-semibold leading-snug", 3)}
            <div className="h-px w-10 opacity-60" style={{ background: texto }} />
            {subtitulo("text-center text-sm opacity-80")}
          </div>
          {autor("text-center text-xs uppercase tracking-[0.25em]")}
        </div>
      );

    case "revista":
      return (
        <div className={`${portadaBase} rounded-sm`} style={{ background: fondo, color: texto }}>
          <div className="flex justify-between px-5 pt-4 text-[10px] font-bold uppercase tracking-widest">
            <span>ebook.pick</span>
            <span>Edición especial</span>
          </div>
          <div className="px-3 pt-2">
            {titulo("font-titulos text-[2.1rem] font-black uppercase leading-[0.95]")}
          </div>
          <div className="flex flex-1 items-end justify-end px-5 pb-2">
            <span className="text-7xl" aria-hidden="true">
              {ebook.modelo.emoji}
            </span>
          </div>
          <div className="px-3 py-3" style={{ background: acento, color: "#3a3142" }}>
            {subtitulo("text-sm font-bold leading-snug")}
            {autor("text-xs font-semibold uppercase tracking-wider")}
          </div>
        </div>
      );

    case "cuaderno":
      return (
        <div
          className={`${portadaBase} items-center justify-center rounded-r-2xl rounded-l-md py-6 pl-10 pr-5`}
          style={{ background: fondo }}
        >
          {/* Espiral */}
          <div className="absolute inset-y-5 left-2.5 flex flex-col justify-between" aria-hidden="true">
            {Array.from({ length: 11 }).map((_, i) => (
              <span key={i} className="block h-3 w-3 rounded-full border-2 border-[#3a3142]/30 bg-white" />
            ))}
          </div>
          {/* Etiqueta con cinta */}
          <div className="relative w-full -rotate-1 rounded-md bg-white px-3 pb-3 pt-5 text-[#3a3142] shadow-md">
            <span
              className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-3 opacity-90"
              style={{ background: acento }}
              aria-hidden="true"
            />
            <div className="cuaderno-mini">
              {titulo("text-xl font-bold leading-8", 2)}
              {subtitulo("text-sm leading-8")}
            </div>
            {autor("text-sm font-semibold")}
          </div>
          <span className="absolute bottom-3 right-4 text-3xl" aria-hidden="true">
            {ebook.modelo.emoji}
          </span>
        </div>
      );

    case "elegante":
      return (
        <div className={`${portadaBase} rounded-sm p-3`} style={{ background: fondo, color: texto }}>
          <div className="h-full border-2 p-1" style={{ borderColor: acento }}>
            <div
              className="flex h-full flex-col items-center justify-between border px-3 py-5 text-center font-serif"
              style={{ borderColor: acento }}
            >
              <span className="text-sm tracking-[0.5em]" style={{ color: acento }} aria-hidden="true">
                ✦ ✦ ✦
              </span>
              <div className="flex w-full flex-col items-center gap-2">
                {titulo("text-center font-serif text-2xl italic leading-tight", 3)}
                <span style={{ color: acento }} aria-hidden="true">
                  — ❦ —
                </span>
                {subtitulo("text-center font-serif text-sm italic opacity-90")}
              </div>
              {autor("text-center font-serif text-xs uppercase tracking-[0.25em]")}
            </div>
          </div>
        </div>
      );

    case "bloques":
      return (
        <div className={`${portadaBase} rounded-xl`} style={{ background: fondo, color: texto }}>
          <div className="relative flex-1 overflow-hidden">
            <span
              className="absolute left-4 top-4 rounded-md px-2 py-1 text-xs font-bold uppercase tracking-wider"
              style={{ background: acento, color: "#3a3142" }}
            >
              {ebook.modelo.tema}
            </span>
            <span
              className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-90"
              style={{ background: acento }}
              aria-hidden="true"
            />
            <span
              className="absolute -bottom-6 left-10 h-20 w-20 rotate-12 bg-white opacity-50"
              aria-hidden="true"
            />
            <span className="absolute bottom-3 right-5 text-5xl" aria-hidden="true">
              {ebook.modelo.emoji}
            </span>
          </div>
          <div className="border-t-8 bg-white px-3 py-3 text-[#3a3142]" style={{ borderColor: acento }}>
            {titulo("font-titulos text-2xl font-extrabold leading-tight", 3)}
            {subtitulo("text-sm text-[#7a6e80]")}
            {autor("text-xs font-bold uppercase tracking-wider")}
          </div>
        </div>
      );

    case "divertido":
      return (
        <div
          className={`${portadaBase} items-center justify-between rounded-[2rem] px-5 py-6 text-center`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `radial-gradient(${acento}55 2px, transparent 2.5px)`,
            backgroundSize: "16px 16px",
            color: texto,
          }}
        >
          <span
            className="flex h-20 w-20 -rotate-12 items-center justify-center rounded-full bg-white text-5xl shadow-md"
            aria-hidden="true"
          >
            {ebook.modelo.emoji}
          </span>
          <div className="w-full -rotate-2 rounded-2xl bg-white p-1 text-[#3a3142]" style={{ boxShadow: `5px 5px 0 ${acento}` }}>
            {titulo("text-center font-titulos text-2xl font-black leading-tight", 3)}
          </div>
          <div className="w-full rotate-1 rounded-full px-3 py-1" style={{ background: acento, color: "#3a3142" }}>
            {subtitulo("text-center text-sm font-bold leading-snug")}
          </div>
          {autor("text-center text-sm font-bold")}
        </div>
      );

    default:
      return (
        <div
          className={`${portadaBase} justify-between rounded-l-[4px] rounded-r-xl p-6`}
          style={{ background: fondo, color: texto, borderLeft: `12px solid ${acento}` }}
        >
          <span className="text-4xl" aria-hidden="true">
            {ebook.modelo.emoji}
          </span>
          <div className="flex flex-col gap-3">
            {titulo("font-titulos text-2xl font-extrabold leading-tight")}
            <div className="h-1 w-14 rounded-full" style={{ background: acento }} />
            {subtitulo("text-base opacity-90")}
          </div>
          {autor("text-sm font-semibold")}
        </div>
      );
  }
}

// ---------- Páginas ----------

// Letras de los textos dentro de las páginas, según el diseño.
const letras: Record<DisenoId, { titulo: string; texto: string }> = {
  clasico: { titulo: "font-titulos text-xl font-bold", texto: "text-muted" },
  minimalista: { titulo: "text-lg font-semibold", texto: "text-sm leading-relaxed text-muted" },
  revista: { titulo: "font-titulos text-2xl font-black uppercase leading-tight", texto: "text-muted" },
  cuaderno: { titulo: "text-xl font-bold leading-8", texto: "leading-8 text-[#4a3f52]" },
  elegante: { titulo: "text-center font-serif text-2xl italic", texto: "text-center font-serif text-muted" },
  bloques: { titulo: "font-titulos text-xl font-extrabold", texto: "text-muted" },
  divertido: { titulo: "font-titulos text-xl font-black", texto: "text-muted" },
};

export function Paginas({
  ebook,
  diseno,
  cambiar,
  cambiarCapitulo,
}: {
  ebook: Ebook;
  diseno: DisenoId;
  cambiar: Cambiar;
  cambiarCapitulo: CambiarCapitulo;
}) {
  const l = letras[diseno];
  const texto = (etiqueta: string, valor: string, onChange: (v: string) => void) => (
    <textarea
      aria-label={etiqueta}
      value={valor}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
      className={`${campo} resize-y ${l.texto}`}
    />
  );

  return (
    <div className={`flex flex-col ${diseno === "minimalista" ? "gap-2" : "gap-5"}`}>
      <Pagina diseno={diseno} etiqueta="Introducción" marca="i" numero={1}>
        {texto("Introducción", ebook.introduccion, (v) => cambiar("introduccion", v))}
      </Pagina>

      {ebook.capitulos.map((c, i) => (
        <Pagina
          key={i}
          diseno={diseno}
          etiqueta={`Capítulo ${i + 1}`}
          marca={String(i + 1).padStart(2, "0")}
          numero={i + 2}
        >
          <input
            aria-label={`Título del capítulo ${i + 1}`}
            value={c.titulo}
            onChange={(e) => cambiarCapitulo(i, "titulo", e.target.value)}
            className={`${campo} ${l.titulo}`}
          />
          {texto(`Texto del capítulo ${i + 1}`, c.texto, (v) => cambiarCapitulo(i, "texto", v))}
        </Pagina>
      ))}

      <Pagina diseno={diseno} etiqueta="Cierre" marca="★" numero={ebook.capitulos.length + 2}>
        {texto("Cierre", ebook.cierre, (v) => cambiar("cierre", v))}
      </Pagina>
    </div>
  );
}

function Pagina({
  diseno,
  etiqueta,
  marca,
  numero,
  children,
}: {
  diseno: DisenoId;
  etiqueta: string;
  marca: string;
  numero: number;
  children: React.ReactNode;
}) {
  const num = <span className="self-end px-2 pt-1 text-xs text-muted">{numero}</span>;

  switch (diseno) {
    case "minimalista":
      return (
        <article className="flex flex-col gap-1 border-t border-border pb-2 pt-6">
          <span className="px-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
            {etiqueta}
          </span>
          {children}
          {num}
        </article>
      );

    case "revista":
      return (
        <article className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-sm border-b-4 border-morado bg-white px-4 py-5 shadow-sm">
          <span className="font-titulos text-5xl font-black leading-none text-morado" aria-hidden="true">
            {marca}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="px-2 text-xs font-bold uppercase tracking-widest text-morado">{etiqueta}</span>
            {children}
            {num}
          </div>
        </article>
      );

    case "cuaderno":
      return (
        <article className="cuaderno flex flex-col rounded-r-xl border border-l-0 border-border px-5 py-2 shadow-[0_2px_0_var(--border)]">
          <span className="px-2 font-semibold text-morado">✏️ {etiqueta}</span>
          {children}
          {num}
        </article>
      );

    case "elegante":
      return (
        <article className="flex flex-col items-center gap-1 border border-border bg-white px-6 py-8 font-serif">
          <span className="text-xs uppercase tracking-[0.3em] text-morado">{etiqueta}</span>
          {children}
          <span className="text-morado" aria-hidden="true">
            ❦
          </span>
          <span className="text-xs text-muted">{numero}</span>
        </article>
      );

    case "bloques":
      return (
        <article className="grid grid-cols-[3.25rem_minmax(0,1fr)] overflow-hidden rounded-xl border border-border bg-white">
          <span
            className="flex justify-center bg-morado pt-5 font-titulos text-xl font-black text-amarillo"
            aria-hidden="true"
          >
            {marca}
          </span>
          <div className="flex min-w-0 flex-col gap-1 px-3 pb-3 pt-4">
            <span className="px-2 text-sm font-bold text-morado">{etiqueta}</span>
            {children}
            {num}
          </div>
        </article>
      );

    case "divertido":
      return (
        <article className="relative mt-3 flex flex-col gap-1 rounded-3xl border-2 border-foreground bg-white px-5 pb-3 pt-7 shadow-[5px_5px_0_var(--amarillo)]">
          <span className="absolute -top-3.5 left-4 -rotate-2 rounded-full border-2 border-foreground bg-amarillo px-3 py-0.5 text-sm font-bold">
            ⭐ {etiqueta}
          </span>
          {children}
          {num}
        </article>
      );

    default:
      return (
        <article className="flex flex-col gap-1 rounded-sm border border-border bg-white px-5 pb-3 pt-5 shadow-[4px_4px_0_var(--lila)]">
          <span className="px-2 text-sm font-semibold text-morado">{etiqueta}</span>
          {children}
          {num}
        </article>
      );
  }
}

// ---------- Mini portadas para elegir el diseño ----------

export function MiniPortada({
  diseno,
  portada,
}: {
  diseno: DisenoId;
  portada: ModeloPlantilla["portada"];
}) {
  const { fondo, acento, texto } = portada;
  const raya = (ancho: string, alto = "h-1.5", color = texto) => (
    <span className={`block ${alto} ${ancho} rounded-full`} style={{ background: color }} />
  );

  const base = "relative flex aspect-[3/4] w-full flex-col overflow-hidden";

  switch (diseno) {
    case "minimalista":
      return (
        <span className={`${base} items-center justify-center gap-1.5 rounded`} style={{ background: fondo }}>
          {raya("w-1/2", "h-1")}
          {raya("w-1/3", "h-1")}
          <span className="block h-px w-4 opacity-60" style={{ background: texto }} />
        </span>
      );
    case "revista":
      return (
        <span className={`${base} rounded-sm`} style={{ background: fondo }}>
          <span className="flex flex-col gap-1 p-1.5">
            {raya("w-full", "h-2.5")}
            {raya("w-3/4", "h-2.5")}
          </span>
          <span className="mt-auto block h-1/4" style={{ background: acento }} />
        </span>
      );
    case "cuaderno":
      return (
        <span className={`${base} items-center justify-center rounded-r-md pl-3`} style={{ background: fondo }}>
          <span className="absolute inset-y-1 left-0.5 flex flex-col justify-between">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="block h-1 w-1 rounded-full bg-white" />
            ))}
          </span>
          <span className="relative flex w-4/5 flex-col gap-1 rounded-sm bg-white p-1.5">
            <span className="absolute -top-1 left-1/3 h-1.5 w-1/3" style={{ background: acento }} />
            {raya("w-full", "h-1", "#3a3142")}
            {raya("w-2/3", "h-1", "#e9e0ea")}
          </span>
        </span>
      );
    case "elegante":
      return (
        <span className={`${base} rounded-sm p-1`} style={{ background: fondo }}>
          <span
            className="flex h-full flex-col items-center justify-center gap-1 border-2 border-double"
            style={{ borderColor: acento }}
          >
            {raya("w-1/2", "h-1")}
            <span className="text-[8px] leading-none" style={{ color: acento }}>
              ❦
            </span>
            {raya("w-1/3", "h-0.5")}
          </span>
        </span>
      );
    case "bloques":
      return (
        <span className={`${base} rounded-md`} style={{ background: fondo }}>
          <span className="absolute -right-3 -top-3 h-9 w-9 rounded-full" style={{ background: acento }} />
          <span
            className="mt-auto flex flex-col gap-1 border-t-4 bg-white p-1.5"
            style={{ borderColor: acento }}
          >
            {raya("w-full", "h-1.5", "#3a3142")}
            {raya("w-1/2", "h-1", "#e9e0ea")}
          </span>
        </span>
      );
    case "divertido":
      return (
        <span
          className={`${base} items-center justify-center gap-1.5 rounded-xl`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `radial-gradient(${acento}66 1px, transparent 1.5px)`,
            backgroundSize: "6px 6px",
          }}
        >
          <span className="block h-4 w-4 rounded-full bg-white" />
          <span className="block h-2.5 w-4/5 -rotate-3 rounded bg-white" />
          <span className="block h-1.5 w-1/2 rounded-full" style={{ background: acento }} />
        </span>
      );
    default:
      return (
        <span
          className={`${base} justify-center gap-1.5 rounded-r-md p-2`}
          style={{ background: fondo, borderLeft: `5px solid ${acento}` }}
        >
          {raya("w-full", "h-2")}
          {raya("w-2/3", "h-1")}
        </span>
      );
  }
}
