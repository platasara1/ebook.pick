"use client";

import { useState } from "react";

import type { ModeloPlantilla } from "@/content/ejemplo";
import type { Estilo } from "./Plantilla";

type Colores = ModeloPlantilla["portada"];

export const letrasTitulo = [
  { nombre: "Elegante", valor: "var(--font-elegante)" },
  { nombre: "A mano", valor: "var(--font-mano)" },
  { nombre: "Moderna", valor: "var(--font-titulos)" },
  { nombre: "Fuerte", valor: "var(--font-abril)" },
  { nombre: "Divertida", valor: "var(--font-pacifico)" },
  { nombre: "Redonda", valor: "var(--font-quicksand)" },
  { nombre: "Simple", valor: "var(--font-texto)" },
];

const letrasTexto = [
  { nombre: "Simple", valor: "var(--font-texto)" },
  { nombre: "Redonda", valor: "var(--font-quicksand)" },
  { nombre: "Elegante", valor: "var(--font-elegante)" },
  { nombre: "A mano", valor: "var(--font-mano)" },
];

// Colores aesthetic para elegir rápido (además del selector libre).
export const paleta = [
  "#ffffff",
  "#fbf8f4",
  "#f6dccb",
  "#f3c9b1",
  "#f1d3d8",
  "#f4d9e4",
  "#e3daf0",
  "#cfe3ea",
  "#dce4d3",
  "#f1e3c8",
  "#c48b9f",
  "#a592c9",
  "#8a9e84",
  "#6e9bae",
  "#5e5470",
  "#3a3142",
];

function Chip({
  activo,
  onClick,
  children,
  style,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      style={style}
      className={`shrink-0 rounded-full border-[1.5px] px-3.5 py-1.5 text-base transition ${
        activo
          ? "border-morado bg-morado text-white"
          : "border-border bg-white text-foreground hover:border-morado"
      }`}
    >
      {children}
    </button>
  );
}

function ElegirColor({
  nombre,
  valor,
  onChange,
}: {
  nombre: string;
  valor: string | undefined;
  onChange: (c: string) => void;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{nombre}</span>
      <div
        className="flex flex-wrap items-center gap-1.5"
        role="group"
        aria-label={nombre}
      >
        {paleta.map((c) => (
          <button
            key={c}
            type="button"
            aria-label={`${nombre}: ${c}`}
            aria-pressed={valor?.toLowerCase() === c}
            onClick={() => onChange(c)}
            className={`h-7 w-7 rounded-full border transition hover:scale-110 ${
              valor?.toLowerCase() === c
                ? "ring-2 ring-morado ring-offset-2"
                : "border-border"
            }`}
            style={{ background: c }}
          />
        ))}
        <label
          className="relative flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-border text-sm focus-within:ring-2 focus-within:ring-morado"
          style={{
            background:
              "conic-gradient(#f3c9b1, #f1d3d8, #e3daf0, #cfe3ea, #dce4d3, #f1e3c8, #f3c9b1)",
          }}
          title="Elegir cualquier color"
        >
          <span aria-hidden="true">＋</span>
          <span className="sr-only">Otro color para {nombre}</span>
          <input
            type="color"
            value={valor && /^#[0-9a-f]{6}$/i.test(valor) ? valor : "#ffffff"}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
    </div>
  );
}

export default function Personalizar({
  estilo,
  setEstilo,
  colores,
  setColores,
  restablecer,
}: {
  estilo: Estilo;
  setEstilo: (e: Estilo) => void;
  colores: Colores;
  setColores: (c: Partial<Colores>) => void;
  restablecer: () => void;
}) {
  const [pestana, setPestana] = useState<"letras" | "portada" | "paginas">(
    "letras",
  );
  const poner = (cambio: Partial<Estilo>) =>
    setEstilo({ ...estilo, ...cambio });
  const grupo = "flex flex-col gap-2";
  const titulo = "font-elegante text-xl";

  return (
    <section
      aria-labelledby="titulo-personalizar"
      className="flex flex-col gap-6 rounded-[2rem] border border-border bg-white/80 p-5 md:p-7"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 id="titulo-personalizar" className="text-2xl">
          Personaliza tu ebook ✦
        </h3>
        <button
          type="button"
          onClick={restablecer}
          className="text-sm font-semibold text-morado underline-offset-4 hover:underline"
        >
          Volver al diseño original
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Qué quieres personalizar"
        className="flex gap-1 rounded-full bg-lila p-1"
      >
        {(
          [
            ["letras", "Aa Letras"],
            ["portada", "🎨 Portada"],
            ["paginas", "📄 Páginas"],
          ] as const
        ).map(([id, nombre]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={pestana === id}
            onClick={() => setPestana(id)}
            className={`flex-1 rounded-full px-3 py-2 text-sm font-semibold transition ${
              pestana === id
                ? "bg-white text-foreground shadow-sm"
                : "text-muted hover:text-foreground"
            }`}
          >
            {nombre}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {pestana === "letras" && (
          <div className="flex flex-col gap-5">
            <div className={grupo}>
              <span className={titulo}>Letra de los títulos</span>
              <div className="flex flex-wrap gap-2">
                <Chip
                  activo={!estilo.letraTitulo}
                  onClick={() => poner({ letraTitulo: undefined })}
                >
                  La del diseño
                </Chip>
                {letrasTitulo.map((l) => (
                  <Chip
                    key={l.nombre}
                    activo={estilo.letraTitulo === l.valor}
                    onClick={() => poner({ letraTitulo: l.valor })}
                    style={{ fontFamily: l.valor }}
                  >
                    {l.nombre}
                  </Chip>
                ))}
              </div>
            </div>

            <div className={grupo}>
              <span className={titulo}>Letra del texto</span>
              <div className="flex flex-wrap gap-2">
                <Chip
                  activo={!estilo.letraTexto}
                  onClick={() => poner({ letraTexto: undefined })}
                >
                  La del diseño
                </Chip>
                {letrasTexto.map((l) => (
                  <Chip
                    key={l.nombre}
                    activo={estilo.letraTexto === l.valor}
                    onClick={() => poner({ letraTexto: l.valor })}
                    style={{ fontFamily: l.valor }}
                  >
                    {l.nombre}
                  </Chip>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-6">
              <div className={grupo}>
                <span className={titulo}>Tamaño del texto</span>
                <div className="flex gap-2">
                  {(
                    [
                      ["s", "A", "Pequeño"],
                      ["m", "A", "Mediano"],
                      ["l", "A", "Grande"],
                    ] as const
                  ).map(([t, letra, nombre], i) => (
                    <Chip
                      key={t}
                      activo={estilo.tamano === t}
                      onClick={() => poner({ tamano: t })}
                    >
                      <span
                        style={{ fontSize: `${0.8 + i * 0.25}rem` }}
                        aria-hidden="true"
                      >
                        {letra}
                      </span>
                      <span className="sr-only">{nombre}</span>
                    </Chip>
                  ))}
                </div>
              </div>
              <div className={grupo}>
                <span className={titulo}>Alineación</span>
                <div className="flex gap-2">
                  {(
                    [
                      ["left", "Izquierda", "M3 5h14M3 9h9M3 13h14M3 17h9"],
                      ["center", "Centro", "M3 5h14M6 9h8M3 13h14M6 17h8"],
                      ["right", "Derecha", "M3 5h14M8 9h9M3 13h14M8 17h9"],
                    ] as const
                  ).map(([a, nombre, d]) => (
                    <Chip
                      key={a}
                      activo={estilo.alineacion === a}
                      onClick={() =>
                        poner({
                          alineacion: estilo.alineacion === a ? undefined : a,
                        })
                      }
                    >
                      <svg
                        viewBox="0 0 20 22"
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d={d} />
                      </svg>
                      <span className="sr-only">{nombre}</span>
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {pestana === "portada" && (
          <div className="flex flex-col gap-5">
            <ElegirColor
              nombre="Fondo"
              valor={colores.fondo}
              onChange={(c) => setColores({ fondo: c })}
            />
            <ElegirColor
              nombre="Detalles"
              valor={colores.acento}
              onChange={(c) => setColores({ acento: c })}
            />
            <ElegirColor
              nombre="Letra"
              valor={colores.texto}
              onChange={(c) => setColores({ texto: c })}
            />
          </div>
        )}

        {pestana === "paginas" && (
          <div className="flex flex-col gap-5">
            <ElegirColor
              nombre="Fondo de las páginas"
              valor={estilo.fondoPagina}
              onChange={(c) => poner({ fondoPagina: c })}
            />
            <ElegirColor
              nombre="Detalles de las páginas"
              valor={estilo.detalles}
              onChange={(c) => poner({ detalles: c })}
            />
            <ElegirColor
              nombre="Letra de las páginas"
              valor={estilo.colorTexto}
              onChange={(c) => poner({ colorTexto: c })}
            />
          </div>
        )}
      </div>
    </section>
  );
}
