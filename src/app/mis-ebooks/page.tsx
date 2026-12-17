import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { withAuth } from "@workos-inc/authkit-nextjs";
import Encabezado from "../Encabezado";
import AsesorVoz from "../AsesorVoz";
import PieDePagina from "../PieDePagina";
import { producto } from "@/content/producto";
import { listarEbooks } from "../crear/acciones";
import ListaEbooks from "./ListaEbooks";

export const metadata: Metadata = {
  title: `Mis ebooks · ${producto.nombre}`,
};

async function Contenido() {
  await withAuth({ ensureSignedIn: true });
  const ebooks = await listarEbooks();

  if (!ebooks.length)
    return (
      <div className="flex flex-col items-start gap-4 rounded-[2rem] bg-lila px-6 py-10">
        <h2 className="text-2xl">Todavía no tienes ebooks guardados</h2>
        <p className="text-muted">
          Crea uno y toca &ldquo;Guardar en Mis ebooks&rdquo; para encontrarlo
          aquí.
        </p>
        <Link href="/crear" className="boton-principal text-lg">
          Crear mi ebook ✦
        </Link>
      </div>
    );

  return <ListaEbooks ebooks={ebooks} />;
}

export default function MisEbooks() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado enCrear />
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 pb-20 pt-6 md:px-8 md:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl">
            Mis ebooks
          </h1>
          <Link href="/crear" className="boton-principal">
            ＋ Nuevo ebook
          </Link>
        </div>
        <Suspense
          fallback={
            <p className="font-mano text-2xl text-morado">
              Buscando tus ebooks…
            </p>
          }
        >
          <Contenido />
        </Suspense>
      </main>
      <PieDePagina />
      <AsesorVoz />
    </div>
  );
}
