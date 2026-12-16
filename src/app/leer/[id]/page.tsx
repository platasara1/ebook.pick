import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Encabezado from "../../Encabezado";
import PieDePagina from "../../PieDePagina";
import { producto } from "@/content/producto";
import { leerPublico } from "@/lib/lectura";
import LectorEbook from "../LectorEbook";

export const metadata: Metadata = {
  title: `Leer un ebook · ${producto.nombre}`,
};

async function Libro({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const libro = await leerPublico(id);
  if (!libro) notFound();
  return (
    <>
      <div className="flex flex-col gap-2 text-center">
        <h1 className="text-[2.2rem] leading-[1.05] md:text-5xl">
          {libro.titulo}
        </h1>
        <p className="font-mano text-2xl text-morado">de {libro.autor}</p>
      </div>
      <LectorEbook datos={libro.datos} />
    </>
  );
}

export default function LeerEbook({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-5 pb-20 pt-6 md:px-8 md:pt-10">
        <Link
          href="/leer"
          className="self-start font-semibold text-morado hover:underline"
        >
          ← Más ebooks para leer
        </Link>
        <Suspense
          fallback={
            <p className="text-center font-mano text-2xl text-morado">
              Abriendo el ebook…
            </p>
          }
        >
          <Libro params={params} />
        </Suspense>
      </main>
      <PieDePagina />
    </div>
  );
}
