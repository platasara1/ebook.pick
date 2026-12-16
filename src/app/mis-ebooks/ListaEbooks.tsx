"use client";

import { useTransition } from "react";
import { MiniPortada } from "../crear/Plantilla";
import { borrarEbook } from "../crear/acciones";
import BotonPublicar from "../crear/BotonPublicar";
import type { ResumenEbook } from "../crear/guardado";

const fecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// La cuadrícula de "Mis ebooks": cada uno con su portada en miniatura.
export default function ListaEbooks({ ebooks }: { ebooks: ResumenEbook[] }) {
  const [borrando, empezar] = useTransition();

  return (
    <ul
      className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4"
      aria-busy={borrando}
    >
      {ebooks.map((e) => (
        <li key={e.id} className="flex flex-col gap-2">
          <a
            href={`/crear/ebook/${e.id}`}
            className="group flex flex-col gap-2"
            aria-label={`Abrir ${e.titulo}`}
          >
            <span className="block overflow-hidden rounded-md shadow-[0_14px_30px_-16px_rgba(58,49,66,0.5)] transition-transform group-hover:-translate-y-1">
              <MiniPortada diseno={e.diseno} portada={e.portada} />
            </span>
            <span className="line-clamp-2 font-elegante text-lg leading-tight group-hover:text-morado">
              {e.titulo}
            </span>
          </a>
          <span className="text-xs text-muted">{fecha(e.actualizado)}</span>
          <BotonPublicar
            id={e.id}
            publicado={e.publicado}
            autor={e.autor}
            pequeno
          />
          <button
            type="button"
            onClick={() => {
              if (confirm(`¿Borrar "${e.titulo}"? No se puede recuperar.`))
                empezar(() => borrarEbook(e.id));
            }}
            className="self-start text-sm font-semibold text-muted underline-offset-4 hover:text-[#b3261e] hover:underline"
          >
            Borrar
          </button>
        </li>
      ))}
    </ul>
  );
}
