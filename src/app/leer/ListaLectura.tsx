"use client";

import Link from "next/link";
import { MiniPortada } from "../crear/Plantilla";
import type { EbookPublico } from "../crear/guardado";

// La biblioteca: portada, título y nombre de autor de cada ebook publicado.
export default function ListaLectura({ ebooks }: { ebooks: EbookPublico[] }) {
  return (
    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
      {ebooks.map((e) => (
        <li key={e.id}>
          <Link
            href={`/leer/${e.id}`}
            className="group flex flex-col gap-2"
            aria-label={`Leer ${e.titulo}, de ${e.autor}`}
          >
            <span className="block overflow-hidden rounded-md shadow-[0_14px_30px_-16px_rgba(58,49,66,0.5)] transition-transform group-hover:-translate-y-1">
              <MiniPortada diseno={e.diseno} portada={e.portada} />
            </span>
            <span className="line-clamp-2 font-elegante text-lg leading-tight group-hover:text-morado">
              {e.titulo}
            </span>
            <span className="text-sm text-muted">de {e.autor}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
