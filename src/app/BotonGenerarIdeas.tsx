"use client";

import Link from "next/link";
import { medir } from "@/lib/medir";

// El botón principal de la página de inicio. Contamos cuántas personas lo tocan.
export default function BotonGenerarIdeas({ texto }: { texto: string }) {
  return (
    <Link
      href="#entrar"
      onClick={() => medir("generar_ideas")}
      className="boton-principal mt-2 text-lg"
    >
      {texto}
    </Link>
  );
}
