import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import Encabezado from "../Encabezado";
import AsesorVoz from "../AsesorVoz";
import PieDePagina from "../PieDePagina";
import { producto } from "@/content/producto";
import ListaLectura from "./ListaLectura";
import { listarPublicos } from "@/lib/lectura";

export const metadata: Metadata = {
  title: `Leer · ${producto.nombre}`,
  description:
    "Ebooks que la comunidad de ebook.pick publicó para leer gratis.",
};

async function Biblioteca() {
  // Se arma en cada visita, para que salgan los ebooks recién publicados.
  await connection();
  const ebooks = await listarPublicos();

  if (!ebooks.length)
    return (
      <div className="flex flex-col items-start gap-4 rounded-[2rem] bg-lila px-6 py-10">
        <h2 className="text-2xl">Todavía no hay ebooks publicados</h2>
        <p className="text-muted">
          Sé la primera persona en publicar uno: créalo, guárdalo y toca
          &ldquo;Publicar&rdquo;.
        </p>
        <Link href="/#entrar" className="boton-principal text-lg">
          Crear mi ebook ✦
        </Link>
      </div>
    );

  return <ListaLectura ebooks={ebooks} />;
}

export default function Leer() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 pb-20 pt-6 md:px-8 md:pt-10">
        <div className="flex flex-col gap-3">
          <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl">
            Ebooks para leer
          </h1>
          <p className="max-w-2xl text-lg text-muted">
            Escritos por la comunidad de {producto.nombre}. Toca uno para
            leerlo, es gratis.
          </p>
        </div>
        <Suspense
          fallback={
            <p className="font-mano text-2xl text-morado">Buscando ebooks…</p>
          }
        >
          <Biblioteca />
        </Suspense>
      </main>
      <PieDePagina />
      <AsesorVoz />
    </div>
  );
}
