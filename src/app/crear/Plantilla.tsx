import { createContext, useContext } from "react";
import type { Capitulo, ModeloPlantilla } from "@/content/ejemplo";

// Estilo de un solo texto (lo que cambias con la barra de edición, como en Canva).
export type ElementoEstilo = {
  fontFamily?: string;
  tamano?: number;
  color?: string;
  negrita?: boolean;
  cursiva?: boolean;
  alineacion?: "left" | "center" | "right";
};

// Lo que la persona personaliza: letras, tamaño, alineación y colores, para todo el ebook
// y también para cada texto por separado.
export type Estilo = {
  letraTitulo?: string;
  letraTexto?: string;
  tamano: "s" | "m" | "l";
  alineacion?: "left" | "center" | "right";
  detalles?: string;
  fondoPagina?: string;
  colorTexto?: string;
  elementos?: Record<string, ElementoEstilo>;
  textos?: Record<string, string>;
  cambiarTexto?: (clave: string, valor: string) => void;
  seleccionar?: (clave: string, nombre: string) => void;
  seleccionado?: string | null;
  // Para descargar: muestra los textos sin cajitas ni botones.
  soloLectura?: boolean;
};

export const estiloInicial: Estilo = { tamano: "m" };
export const EstiloContext = createContext<Estilo>(estiloInicial);

const tamanos = { s: "0.9rem", m: undefined, l: "1.2rem" } as const;

function aCss(e: ElementoEstilo | undefined): React.CSSProperties {
  if (!e) return {};
  const css: React.CSSProperties = {};
  if (e.fontFamily) css.fontFamily = e.fontFamily;
  if (e.tamano) css.fontSize = `${e.tamano}px`;
  if (e.color) css.color = e.color;
  if (e.negrita !== undefined) css.fontWeight = e.negrita ? 700 : 400;
  if (e.cursiva !== undefined) css.fontStyle = e.cursiva ? "italic" : "normal";
  if (e.alineacion) css.textAlign = e.alineacion;
  return css;
}

// Texto que se puede editar (y elegir para darle estilo), o solo leer cuando se descarga.
function Texto({
  clave,
  etiqueta,
  valor,
  onChange,
  className,
  rows,
  style,
  linea,
  enLinea,
}: {
  clave: string;
  etiqueta: string;
  valor: string;
  onChange: (v: string) => void;
  className: string;
  rows?: number;
  style?: React.CSSProperties;
  linea?: boolean;
  enLinea?: boolean;
}) {
  const { soloLectura, elementos, seleccionar, seleccionado } =
    useContext(EstiloContext);
  const estilo = { ...style, ...aCss(elementos?.[clave]) };
  if (soloLectura) {
    const Etq = enLinea ? "span" : "p";
    return (
      <Etq
        className={`whitespace-pre-wrap break-words ${className}`}
        style={estilo}
      >
        {valor}
      </Etq>
    );
  }
  const marcado =
    seleccionado === clave
      ? "outline-2 outline-dashed outline-offset-2 outline-morado"
      : "";
  const comun = {
    "aria-label": etiqueta,
    "data-clave": clave,
    value: valor,
    onFocus: () => seleccionar?.(clave, etiqueta),
    className: `${className} ${marcado}`,
    style: estilo,
  };
  if (linea) {
    return (
      <input
        {...comun}
        size={enLinea ? Math.max(2, valor.length) : undefined}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }
  return (
    <textarea
      {...comun}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

// Textos pequeños (como "Capítulo 1" o la temática) que también se pueden cambiar.
function Etiqueta({
  clave,
  defecto,
  nombre,
}: {
  clave: string;
  defecto: string;
  nombre: string;
}) {
  const { textos, cambiarTexto } = useContext(EstiloContext);
  return (
    <Texto
      clave={clave}
      etiqueta={nombre}
      valor={textos?.[clave] ?? defecto}
      onChange={(v) => cambiarTexto?.(clave, v)}
      className="min-w-[2ch] max-w-full rounded bg-transparent p-0 text-inherit outline-none [field-sizing:content] [font:inherit] [letter-spacing:inherit] [text-align:inherit] [text-transform:inherit] hover:bg-black/5"
      linea
      enLinea
    />
  );
}

// Diseños de plantilla estilo Canva "aesthetic": letras elegantes, toques escritos a mano,
// arcos, figuras orgánicas, cintas y destellos. Todos usan los colores pastel de la temática;
// lo que cambia es cómo se acomodan la portada, el título y las páginas.

export type Ebook = {
  modelo: ModeloPlantilla;
  titulo: string;
  subtitulo: string;
  autor: string;
  introduccion: string;
  capitulos: Capitulo[];
  cierre: string;
  imagenIntro?: string;
  imagenCierre?: string;
};

export type DisenoId =
  | "clasico"
  | "minimalista"
  | "revista"
  | "cuaderno"
  | "elegante"
  | "bloques"
  | "divertido"
  | "boho"
  | "dividida"
  | "aura"
  | "tipografico"
  | "botanico";

export const disenos: { id: DisenoId; nombre: string; descripcion: string }[] =
  [
    {
      id: "clasico",
      nombre: "Arco",
      descripcion: "Ventana en forma de arco y letra escrita a mano",
    },
    {
      id: "minimalista",
      nombre: "Minimal",
      descripcion: "Marco fino, mucho aire y letra elegante",
    },
    {
      id: "revista",
      nombre: "Editorial",
      descripcion: "Como la portada de una revista bonita",
    },
    {
      id: "cuaderno",
      nombre: "Scrapbook",
      descripcion: "Foto polaroid, cintas y notitas",
    },
    {
      id: "elegante",
      nombre: "Elegante",
      descripcion: "Arco con marco, destellos y letra clásica",
    },
    {
      id: "bloques",
      nombre: "Orgánico",
      descripcion: "Figuras suaves como manchas de acuarela",
    },
    {
      id: "divertido",
      nombre: "Retro",
      descripcion: "Cuadritos, estrellas y título con sombra",
    },
    {
      id: "boho",
      nombre: "Boho",
      descripcion: "Arcoíris de tierra, sol y letra a mano",
    },
    {
      id: "dividida",
      nombre: "Dividida",
      descripcion: "Mitad foto, mitad color, título grande",
    },
    {
      id: "aura",
      nombre: "Aura",
      descripcion: "Degradado suave y soñado, como un aura",
    },
    {
      id: "tipografico",
      nombre: "Tipográfico",
      descripcion: "El título gigante es el protagonista",
    },
    {
      id: "botanico",
      nombre: "Botánico",
      descripcion: "Hojitas en las esquinas y marco delicado",
    },
  ];

// Una hoja dibujada con CSS (para el diseño Botánico).
function Hoja({ className, color }: { className: string; color: string }) {
  return (
    <span
      className={`absolute block rounded-[0_100%_0_100%] ${className}`}
      style={{ background: color }}
      aria-hidden="true"
    />
  );
}

// Arcoíris boho: arcos uno dentro de otro.
function Arcoiris({
  className,
  colores,
}: {
  className: string;
  colores: string[];
}) {
  return (
    <span
      className={`absolute block aspect-[2/1] ${className}`}
      aria-hidden="true"
    >
      {colores.map((c, i) => (
        <span
          key={i}
          className="absolute bottom-0 left-1/2 block -translate-x-1/2 rounded-t-full"
          style={{
            background: c,
            width: `${100 - i * 22}%`,
            height: `${100 - i * 22}%`,
          }}
        />
      ))}
    </span>
  );
}

type Cambiar = <K extends keyof Ebook>(clave: K, valor: Ebook[K]) => void;
type CambiarCapitulo = (
  i: number,
  clave: keyof Capitulo,
  valor: string,
) => void;

const CREMA = "#fffdfa";

const campo =
  "w-full rounded-lg bg-transparent px-2 py-1 outline-none transition hover:bg-black/5 focus:bg-white focus:text-[#3a3142] focus:ring-2 focus:ring-morado";

const portadaBase =
  "relative mx-auto flex aspect-[3/4] w-full max-w-xs flex-col overflow-hidden shadow-[10px_12px_0_var(--lila)]";

// Forma de mancha suave (como acuarela).
const mancha = "60% 40% 55% 45% / 55% 45% 60% 40%";

function Destello({ className, color }: { className: string; color: string }) {
  return (
    <span
      className={`absolute leading-none ${className}`}
      style={{ color }}
      aria-hidden="true"
    >
      ✦
    </span>
  );
}

// ---------- Portadas ----------

export function Portada({
  ebook,
  diseno,
  cambiar,
  imagen,
}: {
  ebook: Ebook;
  diseno: DisenoId;
  cambiar: Cambiar;
  imagen: string | null;
}) {
  const { fondo, acento, texto } = ebook.modelo.portada;
  const estilo = useContext(EstiloContext);
  // Si la persona subió una imagen, llena el espacio; si no, va el emoji de la temática.
  const emoji = (clase: string) =>
    imagen ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imagen}
        alt="Imagen de la portada"
        className="absolute inset-0 h-full w-full object-cover"
      />
    ) : (
      <span className={clase} aria-hidden="true">
        {ebook.modelo.emoji}
      </span>
    );
  // Marco para la imagen en los diseños que no tienen un espacio grande para ella.
  const marco = (clase: string, estilo?: React.CSSProperties) =>
    imagen ? (
      <span
        className={`relative block shrink-0 overflow-hidden ${clase}`}
        style={estilo}
      >
        {emoji("")}
      </span>
    ) : null;

  const tema = (
    <Etiqueta clave="tema" defecto={ebook.modelo.tema} nombre="Temática" />
  );
  const temaMin = (
    <Etiqueta
      clave="tema-min"
      defecto={ebook.modelo.tema.toLowerCase()}
      nombre="Temática"
    />
  );
  const titulo = (clase: string, rows = 3) => (
    <Texto
      clave="titulo"
      etiqueta="Título"
      valor={ebook.titulo}
      onChange={(v) => cambiar("titulo", v)}
      rows={rows}
      className={`${campo} resize-none ${clase}`}
      style={
        estilo.letraTitulo ? { fontFamily: estilo.letraTitulo } : undefined
      }
    />
  );
  const subtitulo = (clase: string, rows = 2) => (
    <Texto
      clave="subtitulo"
      etiqueta="Subtítulo"
      valor={ebook.subtitulo}
      onChange={(v) => cambiar("subtitulo", v)}
      rows={rows}
      className={`${campo} resize-none ${clase}`}
    />
  );
  const autor = (clase: string) => (
    <Texto
      clave="autor"
      etiqueta="Autor"
      valor={ebook.autor}
      onChange={(v) => cambiar("autor", v)}
      className={`${campo} ${clase}`}
      linea
    />
  );

  switch (diseno) {
    case "minimalista":
      return (
        <div
          className={`${portadaBase} justify-between rounded-sm px-7 py-8`}
          style={{ background: fondo, color: texto }}
        >
          <span
            className="pointer-events-none absolute inset-3 border opacity-40"
            style={{ borderColor: texto }}
          />
          <div className="flex justify-between px-2 text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">
            <span>
              <Etiqueta clave="vol" defecto="Vol. 01" nombre="Volumen" />
            </span>
            <span>{tema}</span>
          </div>
          <div className="flex flex-col gap-3">
            {marco("mx-2 h-20")}
            {titulo(
              `font-elegante leading-[1.1] ${imagen ? "text-[1.45rem]" : "text-[1.9rem]"}`,
              3,
            )}
            <span
              className="mx-2 block h-px w-12"
              style={{ background: texto }}
            />
            {subtitulo("text-[11px] uppercase tracking-[0.2em] opacity-80")}
          </div>
          {autor("font-mano text-2xl")}
        </div>
      );

    case "revista":
      return (
        <div
          className={`${portadaBase} rounded-sm px-4 pb-4 pt-3`}
          style={{ background: fondo, color: texto }}
        >
          <div
            className="border-y py-1 text-center"
            style={{ borderColor: `${texto}55` }}
          >
            <span className="font-elegante text-2xl italic">
              <Etiqueta
                clave="marca"
                defecto="ebook.pick"
                nombre="Nombre de la revista"
              />
            </span>
          </div>
          <div className="flex justify-between py-1 text-[9px] font-semibold uppercase tracking-[0.25em] opacity-75">
            <span>
              <Etiqueta clave="numero" defecto="N° 01" nombre="Número" />
            </span>
            <span>{tema}</span>
          </div>
          <div
            className="relative mt-1 flex flex-1 items-center justify-center overflow-hidden rounded-[1.25rem]"
            style={{ background: CREMA }}
          >
            <span
              className="absolute -bottom-6 -left-4 h-28 w-28 opacity-70"
              style={{ background: acento, borderRadius: mancha }}
            />
            <span
              className="absolute -right-3 top-3 h-12 w-12 rounded-full opacity-50"
              style={{ background: acento }}
            />
            {emoji("relative text-6xl")}
          </div>
          <div className="pt-2">
            {titulo(
              "font-elegante text-2xl font-medium italic leading-tight",
              2,
            )}
            {subtitulo("text-[11px] uppercase tracking-[0.18em] opacity-80", 2)}
            {autor("font-mano text-xl")}
          </div>
        </div>
      );

    case "cuaderno": {
      const cinta = `repeating-linear-gradient(45deg, ${acento}, ${acento} 4px, ${CREMA} 4px, ${CREMA} 7px)`;
      return (
        <div
          className={`${portadaBase} items-center rounded-md px-5 pb-4 pt-6`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `linear-gradient(${texto}12 1px, transparent 1px), linear-gradient(90deg, ${texto}12 1px, transparent 1px)`,
            backgroundSize: "18px 18px",
            color: texto,
          }}
        >
          {/* Polaroid con cintas */}
          <div className="relative w-3/5 -rotate-3 bg-white p-2 pb-6 shadow-md">
            <span
              className="absolute -left-4 -top-2 h-5 w-14 -rotate-[30deg] opacity-80"
              style={{ background: cinta }}
              aria-hidden="true"
            />
            <span
              className="absolute -right-4 -top-2 h-5 w-14 rotate-[30deg] opacity-80"
              style={{ background: cinta }}
              aria-hidden="true"
            />
            <div
              className="relative flex aspect-square items-center justify-center overflow-hidden"
              style={{ background: `${acento}66` }}
            >
              {emoji("text-5xl")}
            </div>
          </div>
          <div className="mt-3 w-full">
            {titulo(
              "text-center font-mano text-[2rem] font-bold leading-none",
              2,
            )}
          </div>
          <div
            className="w-4/5 rotate-2 px-1 py-1 text-[#3a3142] shadow-sm"
            style={{ background: CREMA }}
          >
            {subtitulo("text-center font-mano text-lg leading-tight")}
          </div>
          <div className="mt-auto w-full">
            {autor("text-center font-mano text-lg")}
          </div>
          <Destello className="right-4 top-4 text-lg" color={acento} />
        </div>
      );
    }

    case "elegante":
      return (
        <div
          className={`${portadaBase} rounded-sm p-4`}
          style={{ background: fondo, color: texto }}
        >
          <div
            className="flex h-full flex-col items-center justify-between rounded-t-full border px-3 pb-4 pt-10 text-center"
            style={{ borderColor: acento }}
          >
            {marco("-mt-4 h-20 w-16 rounded-t-full") ?? (
              <span
                className="text-sm tracking-[0.6em]"
                style={{ color: acento }}
                aria-hidden="true"
              >
                ✦✧✦
              </span>
            )}
            <div className="flex w-full flex-col items-center gap-1">
              {titulo(
                "text-center font-elegante text-[1.7rem] italic leading-tight",
                3,
              )}
              <span
                className="font-elegante"
                style={{ color: acento }}
                aria-hidden="true"
              >
                — ❦ —
              </span>
              {subtitulo("text-center font-elegante text-sm italic opacity-90")}
            </div>
            {autor("text-center text-[10px] uppercase tracking-[0.35em]")}
          </div>
        </div>
      );

    case "bloques":
      return (
        <div
          className={`${portadaBase} justify-between rounded-[1.5rem] p-5`}
          style={{ background: fondo, color: texto }}
        >
          <span
            className="absolute -right-10 -top-8 h-44 w-44 opacity-60"
            style={{ background: acento, borderRadius: mancha }}
          />
          <span
            className="absolute -bottom-12 -left-10 h-40 w-48 opacity-50"
            style={{
              background: CREMA,
              borderRadius: "40% 60% 45% 55% / 50% 40% 60% 50%",
            }}
          />
          <span
            className="absolute bottom-16 right-6 h-16 w-16 opacity-40"
            style={{
              background: acento,
              borderRadius: "50% 50% 40% 60% / 60% 40% 60% 40%",
            }}
          />
          <div className="relative flex items-start justify-between">
            <span className="font-mano text-xl">{temaMin}</span>
            {marco("h-24 w-24 border-4 border-white/70", {
              borderRadius: mancha,
            }) ?? emoji("text-5xl")}
          </div>
          <div className="relative">
            {titulo("font-elegante text-[2rem] font-medium leading-[1.05]", 3)}
            {subtitulo("font-mano text-xl leading-tight")}
          </div>
          <div className="relative">
            {autor("text-[10px] font-semibold uppercase tracking-[0.3em]")}
          </div>
        </div>
      );

    case "divertido": {
      const cuadritos = {
        backgroundImage: `conic-gradient(${acento} 25%, ${CREMA} 0 50%, ${acento} 0 75%, ${CREMA} 0)`,
        backgroundSize: "20px 20px",
      };
      return (
        <div
          className={`${portadaBase} rounded-[1.5rem]`}
          style={{ background: fondo, color: texto }}
        >
          <span className="block h-7 shrink-0" style={cuadritos} />
          <div className="relative flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
            <Destello className="left-5 top-4 text-2xl" color={acento} />
            <Destello className="bottom-6 right-6 text-xl" color={acento} />
            <span
              className="absolute right-8 top-6 text-sm"
              style={{ color: acento }}
              aria-hidden="true"
            >
              ✧
            </span>
            {marco("h-20 w-20 rounded-full border-2", { borderColor: texto }) ??
              emoji("text-4xl")}
            <div
              style={{ "--sombra": acento } as React.CSSProperties}
              className="w-full"
            >
              {titulo(
                "text-center font-titulos text-[1.8rem] font-black leading-[1.05] [text-shadow:3px_3px_0_var(--sombra)]",
                3,
              )}
            </div>
            <div
              className="w-full rounded-full border-2 px-2"
              style={{ borderColor: texto }}
            >
              {subtitulo("text-center text-xs font-semibold leading-snug", 1)}
            </div>
            {autor("text-center font-mano text-xl")}
          </div>
          <span className="block h-7 shrink-0" style={cuadritos} />
        </div>
      );
    }

    case "boho":
      return (
        <div
          className={`${portadaBase} items-center rounded-sm px-5 pb-5 pt-7 text-center`}
          style={{ background: fondo, color: texto }}
        >
          <span className="font-mano text-xl" style={{ color: acento }}>
            {temaMin}
          </span>
          <div className="w-full flex-1">
            {titulo("text-center font-elegante text-[1.8rem] leading-[1.1]", 3)}
            {subtitulo("text-center font-mano text-lg leading-tight")}
          </div>
          <div className="relative h-24 w-full">
            {imagen ? (
              <span className="absolute bottom-0 left-1/2 block h-24 w-40 -translate-x-1/2 overflow-hidden rounded-t-full">
                {emoji("")}
              </span>
            ) : (
              <>
                <Arcoiris
                  className="bottom-0 left-1/2 w-44 -translate-x-1/2"
                  colores={[acento, CREMA, `${acento}88`, fondo]}
                />
                <span
                  className="absolute right-6 top-0 block h-7 w-7 rounded-full"
                  style={{ background: acento }}
                  aria-hidden="true"
                />
              </>
            )}
          </div>
          {autor("mt-2 text-center text-[10px] uppercase tracking-[0.3em]")}
        </div>
      );

    case "dividida":
      return (
        <div
          className={`${portadaBase} rounded-sm`}
          style={{ background: fondo, color: texto }}
        >
          <div
            className="relative flex h-[46%] shrink-0 items-center justify-center overflow-hidden"
            style={{ background: acento }}
          >
            {emoji("text-6xl")}
          </div>
          <div className="flex flex-1 flex-col justify-between px-5 py-4">
            <div>
              <span className="mx-2 block text-[10px] font-semibold uppercase tracking-[0.3em] opacity-70">
                {tema}
              </span>
              {titulo(
                "font-elegante text-[1.65rem] font-semibold leading-[1.05]",
                2,
              )}
              {subtitulo("text-xs leading-snug opacity-80", 2)}
            </div>
            <div className="flex items-center gap-2">
              <span
                className="block h-px flex-1"
                style={{ background: texto, opacity: 0.4 }}
              />
              <div className="w-1/2">
                {autor("text-right font-mano text-lg")}
              </div>
            </div>
          </div>
        </div>
      );

    case "aura":
      return (
        <div
          className={`${portadaBase} items-center justify-center gap-3 rounded-[1.75rem] px-5 text-center`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `radial-gradient(circle at 25% 20%, ${acento} 0, transparent 45%), radial-gradient(circle at 80% 75%, ${CREMA} 0, transparent 50%), radial-gradient(circle at 70% 15%, ${acento}88 0, transparent 35%)`,
            color: texto,
          }}
        >
          {marco("h-24 w-24 rounded-full border-4 border-white/70") ?? (
            <span
              className="block h-16 w-16 rounded-full bg-white/50 blur-[2px]"
              aria-hidden="true"
            />
          )}
          {titulo(
            "text-center font-elegante text-[1.9rem] italic leading-[1.1]",
            3,
          )}
          <div className="w-full rounded-full bg-white/70 px-2 py-1 text-[#3a3142] backdrop-blur-sm">
            {subtitulo("text-center text-xs leading-snug", 2)}
          </div>
          {autor("text-center font-mano text-xl")}
        </div>
      );

    case "tipografico":
      return (
        <div
          className={`${portadaBase} justify-between rounded-sm px-4 py-5`}
          style={{ background: fondo, color: texto }}
        >
          <div className="flex items-center justify-between px-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] opacity-75">
              {tema}
            </span>
            {marco("h-12 w-12 rounded-full") ?? (
              <span className="text-2xl" aria-hidden="true">
                {ebook.modelo.emoji}
              </span>
            )}
          </div>
          {titulo(
            "font-titulos text-[2.4rem] font-extrabold uppercase leading-[0.95] tracking-tight",
            4,
          )}
          <div>
            <span
              className="mx-2 mb-2 block h-2 w-16 rounded-full"
              style={{ background: acento }}
            />
            {subtitulo("text-xs font-semibold leading-snug", 2)}
            {autor("font-mano text-lg")}
          </div>
        </div>
      );

    case "botanico":
      return (
        <div
          className={`${portadaBase} rounded-sm p-3`}
          style={{ background: fondo, color: texto }}
        >
          <Hoja
            className="-left-1 top-6 h-12 w-6 rotate-[25deg] opacity-80"
            color={acento}
          />
          <Hoja
            className="left-4 top-1 h-10 w-5 -rotate-[20deg] opacity-60"
            color={acento}
          />
          <Hoja
            className="-right-1 bottom-8 h-12 w-6 rotate-[200deg] opacity-80"
            color={acento}
          />
          <Hoja
            className="bottom-2 right-5 h-10 w-5 rotate-[150deg] opacity-60"
            color={acento}
          />
          <div
            className="relative flex h-full flex-col items-center justify-center gap-2 rounded-[1.25rem] border px-4 text-center"
            style={{ borderColor: acento, background: CREMA }}
          >
            {marco("h-20 w-20 rounded-full") ?? emoji("text-4xl")}
            {titulo(
              "text-center font-elegante text-[1.6rem] leading-tight text-[#3a3142]",
              3,
            )}
            {subtitulo(
              "text-center font-mano text-lg leading-tight text-[#3a3142]",
            )}
            {autor(
              "text-center text-[10px] uppercase tracking-[0.3em] text-[#3a3142]",
            )}
          </div>
        </div>
      );

    default:
      return (
        <div
          className={`${portadaBase} items-center justify-between rounded-sm px-5 py-6 text-center`}
          style={{ background: fondo, color: texto }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] opacity-75">
            — {tema} —
          </span>
          <div className="relative w-[55%]">
            <span
              className="absolute inset-0 translate-x-2 translate-y-2 rounded-t-full border"
              style={{ borderColor: texto, opacity: 0.4 }}
            />
            <div
              className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-t-full"
              style={{ background: `${acento}99` }}
            >
              {emoji("text-5xl")}
            </div>
            <Destello className="-right-5 -top-1 text-lg" color={acento} />
          </div>
          <div className="w-full">
            {titulo("text-center font-elegante text-2xl leading-tight", 2)}
            {subtitulo("text-center font-mano text-xl leading-tight")}
          </div>
          {autor("text-center text-[10px] uppercase tracking-[0.3em]")}
        </div>
      );
  }
}

// ---------- Páginas ----------

// Letras de los textos dentro de las páginas, según el diseño.
const letras: Record<DisenoId, { titulo: string; texto: string }> = {
  clasico: {
    titulo: "text-center font-elegante text-2xl",
    texto: "text-center text-muted",
  },
  minimalista: {
    titulo: "font-elegante text-xl",
    texto: "text-sm leading-relaxed text-muted",
  },
  revista: {
    titulo: "font-elegante text-2xl italic leading-tight",
    texto: "text-muted",
  },
  cuaderno: {
    titulo: "font-mano text-3xl font-bold leading-8",
    texto: "leading-8 text-[#4a3f52]",
  },
  elegante: {
    titulo: "text-center font-elegante text-2xl italic",
    texto: "text-center font-elegante text-muted",
  },
  bloques: { titulo: "font-elegante text-2xl", texto: "text-muted" },
  divertido: { titulo: "font-titulos text-xl font-black", texto: "text-muted" },
  boho: {
    titulo: "text-center font-elegante text-2xl",
    texto: "text-center text-muted",
  },
  dividida: {
    titulo: "font-elegante text-2xl font-semibold leading-tight",
    texto: "text-muted",
  },
  aura: {
    titulo: "text-center font-elegante text-2xl italic",
    texto: "text-center text-muted",
  },
  tipografico: {
    titulo:
      "font-titulos text-2xl font-extrabold uppercase leading-none tracking-tight",
    texto: "text-muted",
  },
  botanico: {
    titulo: "text-center font-elegante text-2xl",
    texto: "text-center text-muted",
  },
};

// Forma de la imagen dentro de cada página, según el diseño.
const formaImagen: Record<DisenoId, string> = {
  clasico: "mx-auto aspect-[4/3] w-3/4 rounded-t-[999px]",
  minimalista: "aspect-[16/9] w-full",
  revista: "aspect-[16/9] w-full rounded-xl",
  cuaderno:
    "mx-auto aspect-[4/3] w-11/12 rotate-1 border-8 border-b-[1.75rem] border-white shadow-md",
  elegante: "mx-auto aspect-[4/5] w-1/2 rounded-t-[999px]",
  bloques: "aspect-[16/9] w-full rounded-[1.5rem_2.5rem_1.5rem_2.5rem]",
  divertido: "aspect-[16/9] w-full rounded-2xl border-2 border-foreground",
  boho: "mx-auto aspect-[2/1] w-4/5 rounded-t-full",
  dividida: "aspect-[16/9] w-full",
  aura: "mx-auto aspect-square w-1/2 rounded-full border-4 border-white",
  tipografico: "aspect-[16/9] w-full rounded-md",
  botanico: "mx-auto aspect-square w-1/2 rounded-full",
};

export type ParteConImagen = "intro" | "cierre" | number;

export function Paginas({
  ebook,
  diseno,
  cambiar,
  cambiarCapitulo,
  agregarCapitulo,
  agregarPagina,
  quitarCapitulo,
  cambiarImagen,
}: {
  ebook: Ebook;
  diseno: DisenoId;
  cambiar: Cambiar;
  cambiarCapitulo: CambiarCapitulo;
  agregarCapitulo: () => void;
  agregarPagina: (despues: number) => void;
  quitarCapitulo: (i: number) => void;
  cambiarImagen: (parte: ParteConImagen, archivo: File | null) => void;
}) {
  const l = letras[diseno];
  const capitulosReales = ebook.capitulos.filter((c) => !c.extra).length;
  // Número de capítulo de cada página (las páginas extra no cuentan).
  const numeros = ebook.capitulos.map(
    (_, i) => ebook.capitulos.slice(0, i + 1).filter((c) => !c.extra).length,
  );
  const estilo = useContext(EstiloContext);
  const texto = (
    clave: string,
    etiqueta: string,
    valor: string,
    onChange: (v: string) => void,
  ) => (
    <Texto
      clave={clave}
      etiqueta={etiqueta}
      valor={valor}
      onChange={onChange}
      rows={3}
      className={`${campo} ${estilo.soloLectura ? "" : "min-h-[5.5rem]"} resize-y [field-sizing:content] ${l.texto}`}
      style={{
        fontFamily: estilo.letraTexto,
        fontSize: tamanos[estilo.tamano],
        textAlign: estilo.alineacion,
        color: estilo.colorTexto,
      }}
    />
  );

  return (
    <div
      className="libro flex flex-col gap-6"
      style={
        {
          ...(estilo.detalles
            ? {
                "--morado": estilo.detalles,
                "--amarillo": `${estilo.detalles}55`,
              }
            : {}),
        } as React.CSSProperties
      }
    >
      <Pagina
        diseno={diseno}
        etiqueta="Introducción"
        clave="intro"
        marca="i"
        numero={1}
        imagen={ebook.imagenIntro}
        onImagen={(f) => cambiarImagen("intro", f)}
        onAgregarPagina={() => agregarPagina(-1)}
      >
        {texto("intro", "Introducción", ebook.introduccion, (v) =>
          cambiar("introduccion", v),
        )}
      </Pagina>

      {ebook.capitulos.map((c, i) => {
        // Una página extra sigue al capítulo anterior: no tiene título ni número de capítulo.
        if (c.extra)
          return (
            <Pagina
              key={i}
              diseno={diseno}
              etiqueta="Página"
              clave={`cap:${i}`}
              marca="·"
              numero={i + 2}
              imagen={c.imagen}
              onImagen={(f) => cambiarImagen(i, f)}
              onAgregarPagina={() => agregarPagina(i)}
              onQuitar={() => quitarCapitulo(i)}
              quitarTexto="✕ Quitar página"
            >
              {texto(
                `cap:${i}:texto`,
                `Texto de la página ${i + 2}`,
                c.texto,
                (v) => cambiarCapitulo(i, "texto", v),
              )}
            </Pagina>
          );
        const n = numeros[i];
        return (
          <Pagina
            key={i}
            diseno={diseno}
            etiqueta={`Capítulo ${n}`}
            clave={`cap:${i}`}
            marca={String(n).padStart(2, "0")}
            numero={i + 2}
            imagen={c.imagen}
            onImagen={(f) => cambiarImagen(i, f)}
            onAgregarPagina={() => agregarPagina(i)}
            onQuitar={capitulosReales > 1 ? () => quitarCapitulo(i) : undefined}
            quitarTexto="✕ Quitar capítulo"
          >
            <Texto
              clave={`cap:${i}:titulo`}
              etiqueta={`Título del capítulo ${n}`}
              valor={c.titulo}
              onChange={(v) => cambiarCapitulo(i, "titulo", v)}
              className={`${campo} ${l.titulo}`}
              style={{
                fontFamily: estilo.letraTitulo,
                textAlign: estilo.alineacion,
                color: estilo.colorTexto,
              }}
              linea
            />
            {texto(`cap:${i}:texto`, `Texto del capítulo ${n}`, c.texto, (v) =>
              cambiarCapitulo(i, "texto", v),
            )}
          </Pagina>
        );
      })}

      {!estilo.soloLectura && (
        <div className="mx-auto grid w-full max-w-[30rem] grid-cols-2 gap-3">
          <button
            type="button"
            onClick={agregarCapitulo}
            className="rounded-2xl border-2 border-dashed border-morado/60 bg-lila px-4 py-5 text-base font-semibold text-morado transition hover:border-morado"
          >
            ＋ Agregar capítulo
          </button>
          <button
            type="button"
            onClick={() => agregarPagina(ebook.capitulos.length - 1)}
            className="rounded-2xl border-2 border-dashed border-morado/60 bg-white px-4 py-5 text-base font-semibold text-morado transition hover:border-morado"
          >
            ＋ Agregar página
          </button>
        </div>
      )}

      <Pagina
        diseno={diseno}
        etiqueta="Cierre"
        clave="cierre"
        marca="✦"
        numero={ebook.capitulos.length + 2}
        imagen={ebook.imagenCierre}
        onImagen={(f) => cambiarImagen("cierre", f)}
      >
        {texto("cierre", "Cierre", ebook.cierre, (v) => cambiar("cierre", v))}
      </Pagina>
    </div>
  );
}

// Botones de cada página: poner o quitar imagen, y quitar el capítulo.
function Controles({
  etiqueta,
  imagen,
  onImagen,
  onQuitar,
  quitarTexto,
  onAgregarPagina,
  centrado,
}: {
  etiqueta: string;
  imagen?: string;
  onImagen: (archivo: File | null) => void;
  onQuitar?: () => void;
  quitarTexto?: string;
  onAgregarPagina?: () => void;
  centrado: boolean;
}) {
  const boton =
    "rounded-full border-[1.5px] border-morado/40 bg-white px-3.5 py-1.5 text-sm font-semibold text-morado transition hover:border-morado";
  return (
    <div
      className={`flex flex-wrap items-center gap-2 px-2 pt-2 ${centrado ? "justify-center" : ""}`}
    >
      <label
        className={`${boton} cursor-pointer focus-within:outline focus-within:outline-3 focus-within:outline-amarillo`}
      >
        📷 {imagen ? "Cambiar imagen" : "Agregar imagen"}
        <span className="sr-only"> en {etiqueta}</span>
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={(e) => {
            const archivo = e.target.files?.[0];
            if (archivo) onImagen(archivo);
            e.target.value = "";
          }}
        />
      </label>
      {imagen && (
        <button type="button" onClick={() => onImagen(null)} className={boton}>
          Quitar imagen
        </button>
      )}
      {onAgregarPagina && (
        <button
          type="button"
          onClick={onAgregarPagina}
          className={boton}
          aria-label={`Agregar una página después de ${etiqueta}`}
        >
          ＋ Página aquí
        </button>
      )}
      {onQuitar && (
        <button
          type="button"
          onClick={onQuitar}
          className={boton}
          aria-label={`Quitar ${etiqueta}`}
        >
          {quitarTexto ?? "✕ Quitar"}
        </button>
      )}
    </div>
  );
}

function Pagina({
  diseno,
  etiqueta,
  clave,
  marca,
  numero,
  imagen,
  onImagen,
  onQuitar,
  quitarTexto,
  onAgregarPagina,
  children,
}: {
  diseno: DisenoId;
  etiqueta: string;
  clave: string;
  marca: string;
  numero: number;
  imagen?: string;
  onImagen: (archivo: File | null) => void;
  onQuitar?: () => void;
  quitarTexto?: string;
  onAgregarPagina?: () => void;
  children: React.ReactNode;
}) {
  const etq = (
    <Etiqueta
      clave={`etq:${clave}`}
      defecto={etiqueta}
      nombre={`Nombre de la página (${etiqueta})`}
    />
  );
  const centrado = ["clasico", "elegante", "boho", "aura", "botanico"].includes(
    diseno,
  );
  const num = (
    <span className="mt-auto self-end px-2 pt-1 text-xs text-muted">
      {numero}
    </span>
  );
  const foto = imagen ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imagen}
      alt={`Imagen de ${etiqueta}`}
      className={`my-2 object-cover ${formaImagen[diseno]}`}
    />
  ) : null;
  const { soloLectura, fondoPagina } = useContext(EstiloContext);
  const pinta = fondoPagina ? { background: fondoPagina } : undefined;
  const controles = soloLectura ? null : (
    <Controles
      etiqueta={etiqueta}
      imagen={imagen}
      onImagen={onImagen}
      onQuitar={onQuitar}
      quitarTexto={quitarTexto}
      onAgregarPagina={onAgregarPagina}
      centrado={centrado}
    />
  );

  switch (diseno) {
    case "minimalista":
      return (
        <article
          className="flex flex-col gap-1 border-t border-border pb-2 pt-6"
          style={pinta}
        >
          <span className="px-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
            {etq}
          </span>
          {foto}
          {children}
          {controles}
          {num}
        </article>
      );

    case "revista":
      return (
        <article
          className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-2xl bg-white px-4 py-5 shadow-[0_2px_12px_rgba(58,49,66,0.06)]"
          style={pinta}
        >
          <span
            className="font-elegante text-5xl italic leading-none text-morado"
            aria-hidden="true"
          >
            {marca}
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <span className="px-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-morado">
              {etq}
            </span>
            {foto}
            {children}
            {controles}
            {num}
          </div>
        </article>
      );

    case "cuaderno":
      return (
        <article
          className="cuaderno relative mt-2 flex flex-col rounded-r-xl border border-l-0 border-border px-5 py-2 shadow-[0_2px_0_var(--border)]"
          style={pinta}
        >
          <span
            className="absolute -top-2.5 right-8 h-5 w-16 rotate-3 opacity-80"
            style={{
              background:
                "repeating-linear-gradient(45deg, var(--amarillo), var(--amarillo) 4px, #fffdfa 4px, #fffdfa 7px)",
            }}
            aria-hidden="true"
          />
          <span className="px-2 font-mano text-xl font-bold text-morado">
            {etq} ♡
          </span>
          {foto}
          {children}
          {controles}
          {num}
        </article>
      );

    case "elegante":
      return (
        <article
          className="flex flex-col items-center gap-1 rounded-t-[3rem] border border-border bg-white px-6 pb-6 pt-8"
          style={pinta}
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-morado">
            {etq}
          </span>
          {foto}
          {children}
          {controles}
          <span className="font-elegante text-morado" aria-hidden="true">
            — ❦ —
          </span>
          <span className="mt-auto text-xs text-muted">{numero}</span>
        </article>
      );

    case "bloques":
      return (
        <article
          className="relative flex flex-col gap-1 overflow-hidden rounded-[2rem_3rem_2rem_3rem] bg-card px-6 pb-4 pt-6"
          style={pinta}
        >
          <span
            className="absolute -right-6 -top-6 h-20 w-20 bg-amarillo opacity-50"
            style={{ borderRadius: mancha }}
            aria-hidden="true"
          />
          <span className="relative px-2 font-mano text-xl font-bold text-morado">
            {etq}
          </span>
          <div className="relative flex flex-1 flex-col gap-1">
            {foto}
            {children}
            {controles}
          </div>
          {num}
        </article>
      );

    case "divertido":
      return (
        <article
          className="relative mt-3 flex flex-col gap-1 rounded-3xl border-2 border-foreground bg-white px-5 pb-3 pt-7 shadow-[5px_5px_0_var(--amarillo)]"
          style={pinta}
        >
          <span className="absolute -top-3.5 left-4 -rotate-2 rounded-full border-2 border-foreground bg-amarillo px-3 py-0.5 text-sm font-bold">
            ✦ {etq}
          </span>
          {foto}
          {children}
          {controles}
          {num}
        </article>
      );

    case "boho":
      return (
        <article
          className="relative flex flex-col items-center gap-1 overflow-hidden rounded-[1.5rem] bg-white px-6 pb-4 pt-6"
          style={pinta}
        >
          <Arcoiris
            className="-bottom-4 -right-6 w-24 opacity-30"
            colores={["var(--amarillo)", "#fff", "var(--lila)", "#fff"]}
          />
          <span className="font-mano text-2xl font-bold text-morado">
            {etq}
          </span>
          <div className="relative flex w-full flex-1 flex-col items-center gap-1">
            {foto}
            {children}
            {controles}
          </div>
          <span className="mt-auto pt-1 text-xs text-muted">{numero}</span>
        </article>
      );

    case "dividida":
      return (
        <article
          className="flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_2px_12px_rgba(58,49,66,0.06)]"
          style={pinta}
        >
          <div className="flex items-center justify-between bg-amarillo px-5 py-3">
            <span className="text-xs font-semibold uppercase tracking-[0.25em]">
              {etq}
            </span>
            <span className="font-elegante text-2xl">{marca}</span>
          </div>
          <div className="flex flex-1 flex-col gap-1 px-4 pb-3 pt-3">
            {foto}
            {children}
            {controles}
            {num}
          </div>
        </article>
      );

    case "aura":
      return (
        <article
          className="flex flex-col items-center gap-1 rounded-[2rem] px-6 pb-4 pt-7"
          style={
            pinta ?? {
              background:
                "radial-gradient(circle at 15% 10%, var(--lila) 0, transparent 50%), radial-gradient(circle at 90% 90%, #f6dccb 0, transparent 50%), #fff",
            }
          }
        >
          <span className="rounded-full bg-white/70 px-3 py-0.5 text-xs font-semibold text-morado">
            {etq}
          </span>
          {foto}
          {children}
          {controles}
          <span className="mt-auto pt-1 text-xs text-muted">{numero}</span>
        </article>
      );

    case "tipografico":
      return (
        <article
          className="flex flex-col gap-1 border-l-[6px] border-morado bg-white px-4 pb-3 pt-4"
          style={pinta}
        >
          <span
            className="px-2 font-titulos text-5xl font-extrabold leading-none text-lila [-webkit-text-stroke:1.5px_var(--morado)]"
            aria-hidden="true"
          >
            {marca}
          </span>
          <span className="px-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted">
            {etq}
          </span>
          {foto}
          {children}
          {controles}
          {num}
        </article>
      );

    case "botanico":
      return (
        <article
          className="relative flex flex-col items-center gap-1 overflow-hidden rounded-[1.5rem] border border-border bg-white px-6 pb-4 pt-8"
          style={pinta}
        >
          <Hoja
            className="-left-1 top-3 h-9 w-5 rotate-[25deg] opacity-50"
            color="#a9bfa0"
          />
          <Hoja
            className="left-3 -top-1 h-8 w-4 -rotate-[25deg] opacity-40"
            color="#a9bfa0"
          />
          <Hoja
            className="-right-1 bottom-3 h-9 w-5 rotate-[200deg] opacity-50"
            color="#a9bfa0"
          />
          <span className="font-elegante text-sm italic text-[#7a8f72]">
            {etq}
          </span>
          <div className="relative flex w-full flex-1 flex-col items-center gap-1">
            {foto}
            {children}
            {controles}
          </div>
          <span className="mt-auto pt-1 text-xs text-muted">{numero}</span>
        </article>
      );

    default:
      return (
        <article
          className="flex flex-col items-center gap-1 rounded-t-[999px] border border-border bg-white px-6 pb-4 pt-12"
          style={pinta}
        >
          <span className="font-mano text-2xl font-bold text-morado">
            {etq}
          </span>
          {foto}
          {children}
          {controles}
          <span className="mt-auto pt-1 text-xs text-muted">{numero}</span>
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
    <span
      className={`block ${alto} ${ancho} rounded-full`}
      style={{ background: color }}
    />
  );
  const base = "relative flex aspect-[3/4] w-full flex-col overflow-hidden";

  switch (diseno) {
    case "minimalista":
      return (
        <span
          className={`${base} justify-center gap-1.5 rounded-sm px-2.5`}
          style={{ background: fondo }}
        >
          <span
            className="absolute inset-1 border opacity-40"
            style={{ borderColor: texto }}
          />
          {raya("w-4/5", "h-1.5")}
          {raya("w-3/5", "h-1.5")}
          {raya("w-1/4", "h-px")}
        </span>
      );
    case "revista":
      return (
        <span
          className={`${base} gap-1 rounded-sm p-1.5`}
          style={{ background: fondo }}
        >
          {raya("w-full", "h-1")}
          <span
            className="relative block flex-1 overflow-hidden rounded-md"
            style={{ background: CREMA }}
          >
            <span
              className="absolute -bottom-2 -left-2 h-8 w-8"
              style={{ background: acento, borderRadius: mancha }}
            />
          </span>
          {raya("w-3/4", "h-1.5")}
        </span>
      );
    case "cuaderno":
      return (
        <span
          className={`${base} items-center justify-center gap-1.5 rounded`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `linear-gradient(${texto}14 1px, transparent 1px), linear-gradient(90deg, ${texto}14 1px, transparent 1px)`,
            backgroundSize: "6px 6px",
          }}
        >
          <span className="relative block w-1/2 -rotate-6 bg-white p-0.5 pb-1.5">
            <span
              className="absolute -left-1 -top-0.5 h-1.5 w-4 -rotate-12"
              style={{ background: acento }}
            />
            <span
              className="block aspect-square"
              style={{ background: `${acento}66` }}
            />
          </span>
          {raya("w-3/5", "h-1.5")}
        </span>
      );
    case "elegante":
      return (
        <span
          className={`${base} rounded-sm p-1.5`}
          style={{ background: fondo }}
        >
          <span
            className="flex h-full flex-col items-center justify-center gap-1 rounded-t-full border"
            style={{ borderColor: acento }}
          >
            <span className="text-[7px] leading-none" style={{ color: acento }}>
              ✦
            </span>
            {raya("w-1/2", "h-1")}
            {raya("w-1/3", "h-0.5")}
          </span>
        </span>
      );
    case "bloques":
      return (
        <span
          className={`${base} justify-end gap-1 rounded-xl p-2`}
          style={{ background: fondo }}
        >
          <span
            className="absolute -right-3 -top-3 h-12 w-12 opacity-60"
            style={{ background: acento, borderRadius: mancha }}
          />
          <span
            className="absolute -bottom-3 -left-3 h-9 w-12 opacity-60"
            style={{ background: CREMA, borderRadius: mancha }}
          />
          <span className="relative">{raya("w-4/5", "h-1.5")}</span>
          <span className="relative">{raya("w-1/2", "h-1")}</span>
        </span>
      );
    case "divertido": {
      const cuadritos = {
        backgroundImage: `conic-gradient(${acento} 25%, ${CREMA} 0 50%, ${acento} 0 75%, ${CREMA} 0)`,
        backgroundSize: "8px 8px",
      };
      return (
        <span className={`${base} rounded-xl`} style={{ background: fondo }}>
          <span className="block h-2.5" style={cuadritos} />
          <span className="flex flex-1 flex-col items-center justify-center gap-1">
            <span className="text-[8px] leading-none" style={{ color: acento }}>
              ✦
            </span>
            {raya("w-3/5", "h-2")}
            <span
              className="block h-2 w-1/2 rounded-full border"
              style={{ borderColor: texto }}
            />
          </span>
          <span className="block h-2.5" style={cuadritos} />
        </span>
      );
    }
    case "boho":
      return (
        <span
          className={`${base} items-center gap-1 rounded-sm px-2 pt-3`}
          style={{ background: fondo }}
        >
          {raya("w-4/5", "h-1.5")}
          {raya("w-1/2", "h-1")}
          <Arcoiris
            className="bottom-1 left-1/2 w-4/5 -translate-x-1/2"
            colores={[acento, CREMA, `${acento}88`, fondo]}
          />
        </span>
      );
    case "dividida":
      return (
        <span className={`${base} rounded-sm`} style={{ background: fondo }}>
          <span className="block h-[46%]" style={{ background: acento }} />
          <span className="flex flex-1 flex-col justify-center gap-1 px-2">
            {raya("w-4/5", "h-2")}
            {raya("w-1/2", "h-1")}
          </span>
        </span>
      );
    case "aura":
      return (
        <span
          className={`${base} items-center justify-center gap-1 rounded-xl`}
          style={{
            backgroundColor: fondo,
            backgroundImage: `radial-gradient(circle at 25% 20%, ${acento} 0, transparent 50%), radial-gradient(circle at 80% 80%, ${CREMA} 0, transparent 55%)`,
          }}
        >
          <span className="block h-4 w-4 rounded-full bg-white/60" />
          {raya("w-3/5", "h-1.5")}
          {raya("w-2/5", "h-1")}
        </span>
      );
    case "tipografico":
      return (
        <span
          className={`${base} justify-center gap-1 rounded-sm px-2`}
          style={{ background: fondo }}
        >
          {raya("w-full", "h-3")}
          {raya("w-4/5", "h-3")}
          {raya("w-3/5", "h-3")}
          {raya("w-1/4", "h-1", acento)}
        </span>
      );
    case "botanico":
      return (
        <span
          className={`${base} rounded-sm p-1.5`}
          style={{ background: fondo }}
        >
          <Hoja
            className="-left-0.5 top-2 h-5 w-2.5 rotate-[25deg]"
            color={acento}
          />
          <Hoja
            className="-right-0.5 bottom-2 h-5 w-2.5 rotate-[200deg]"
            color={acento}
          />
          <span
            className="flex h-full flex-col items-center justify-center gap-1 rounded-lg border"
            style={{ borderColor: acento, background: CREMA }}
          >
            {raya("w-3/5", "h-1.5", "#3a3142")}
            {raya("w-2/5", "h-1", "#3a3142")}
          </span>
        </span>
      );
    default:
      return (
        <span
          className={`${base} items-center justify-center gap-1.5 rounded-sm`}
          style={{ background: fondo }}
        >
          <span
            className="block aspect-[4/5] w-2/5 rounded-t-full"
            style={{ background: `${acento}99` }}
          />
          {raya("w-1/2", "h-1")}
          {raya("w-1/3", "h-0.5")}
        </span>
      );
  }
}
