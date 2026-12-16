"use client";

import { letrasTitulo, paleta } from "./Personalizar";
import type { ElementoEstilo } from "./Plantilla";

// Barra de edición estilo Canva: aparece abajo cuando tocas un texto
// y cambia solo ese texto.
export default function BarraTexto({
  clave,
  nombre,
  valor,
  cambiar,
  cerrar,
}: {
  clave: string;
  nombre: string;
  valor: ElementoEstilo;
  cambiar: (e: ElementoEstilo | null) => void;
  cerrar: () => void;
}) {
  const poner = (cambio: Partial<ElementoEstilo>) =>
    cambiar({ ...valor, ...cambio });

  // Para agrandar o achicar partimos del tamaño que el texto tiene ahora en pantalla.
  function tamano(paso: number) {
    const el = document.querySelector<HTMLElement>(
      `[data-clave="${CSS.escape(clave)}"]`,
    );
    const actual =
      valor.tamano ?? (el ? parseFloat(getComputedStyle(el).fontSize) : 16);
    poner({ tamano: Math.min(80, Math.max(8, Math.round(actual + paso))) });
  }

  const boton = (activo: boolean) =>
    `flex h-10 min-w-10 shrink-0 items-center justify-center rounded-xl border-[1.5px] px-2.5 text-base transition ${
      activo
        ? "border-morado bg-morado text-white"
        : "border-border bg-white text-foreground hover:border-morado"
    }`;

  return (
    <div
      role="toolbar"
      aria-label={`Editar ${nombre}`}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(58,49,66,0.12)] backdrop-blur"
      // Que tocar la barra no saque el texto de la selección.
      onMouseDown={(e) => {
        if ((e.target as HTMLElement).tagName !== "INPUT") e.preventDefault();
      }}
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate text-sm font-semibold text-muted">
            Editando: <span className="text-foreground">{nombre}</span>
          </span>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => cambiar(null)}
              className="rounded-full px-3 py-1.5 text-sm font-semibold text-morado hover:underline"
            >
              Quitar cambios
            </button>
            <button
              type="button"
              onClick={cerrar}
              className="rounded-full bg-morado px-4 py-1.5 text-sm font-semibold text-white"
            >
              Listo ✓
            </button>
          </div>
        </div>

        <div
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          role="group"
          aria-label="Letra"
        >
          {letrasTitulo.map((l) => (
            <button
              key={l.nombre}
              type="button"
              aria-pressed={valor.fontFamily === l.valor}
              onClick={() =>
                poner({
                  fontFamily:
                    valor.fontFamily === l.valor ? undefined : l.valor,
                })
              }
              className={boton(valor.fontFamily === l.valor)}
              style={{ fontFamily: l.valor }}
            >
              {l.nombre}
            </button>
          ))}
        </div>

        <div className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
          <button
            type="button"
            onClick={() => tamano(-2)}
            className={boton(false)}
            aria-label="Letra más pequeña"
          >
            A−
          </button>
          <span className="w-9 shrink-0 text-center text-sm tabular-nums text-muted">
            {valor.tamano ?? "–"}
          </span>
          <button
            type="button"
            onClick={() => tamano(2)}
            className={boton(false)}
            aria-label="Letra más grande"
          >
            A+
          </button>
          <span
            className="mx-1 h-6 w-px shrink-0 bg-border"
            aria-hidden="true"
          />
          <button
            type="button"
            aria-pressed={Boolean(valor.negrita)}
            onClick={() => poner({ negrita: !valor.negrita })}
            className={`${boton(Boolean(valor.negrita))} font-bold`}
            aria-label="Negrita"
          >
            B
          </button>
          <button
            type="button"
            aria-pressed={Boolean(valor.cursiva)}
            onClick={() => poner({ cursiva: !valor.cursiva })}
            className={`${boton(Boolean(valor.cursiva))} font-elegante italic`}
            aria-label="Cursiva"
          >
            I
          </button>
          <span
            className="mx-1 h-6 w-px shrink-0 bg-border"
            aria-hidden="true"
          />
          {(
            [
              [
                "left",
                "Alinear a la izquierda",
                "M3 5h14M3 9h9M3 13h14M3 17h9",
              ],
              ["center", "Centrar", "M3 5h14M6 9h8M3 13h14M6 17h8"],
              ["right", "Alinear a la derecha", "M3 5h14M8 9h9M3 13h14M8 17h9"],
            ] as const
          ).map(([a, etiqueta, d]) => (
            <button
              key={a}
              type="button"
              aria-pressed={valor.alineacion === a}
              aria-label={etiqueta}
              onClick={() =>
                poner({ alineacion: valor.alineacion === a ? undefined : a })
              }
              className={boton(valor.alineacion === a)}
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
            </button>
          ))}
        </div>

        <div
          className="-mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
          role="group"
          aria-label="Color de la letra"
        >
          {paleta.map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Color ${c}`}
              aria-pressed={valor.color === c}
              onClick={() => poner({ color: c })}
              className={`h-8 w-8 shrink-0 rounded-full border ${
                valor.color === c
                  ? "ring-2 ring-morado ring-offset-2"
                  : "border-border"
              }`}
              style={{ background: c }}
            />
          ))}
          <label
            className="relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-sm"
            style={{
              background:
                "conic-gradient(#f3c9b1, #f1d3d8, #e3daf0, #cfe3ea, #dce4d3, #f1e3c8, #f3c9b1)",
            }}
          >
            <span aria-hidden="true">＋</span>
            <span className="sr-only">Otro color</span>
            <input
              type="color"
              value={
                valor.color && /^#[0-9a-f]{6}$/i.test(valor.color)
                  ? valor.color
                  : "#3a3142"
              }
              onChange={(e) => poner({ color: e.target.value })}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
