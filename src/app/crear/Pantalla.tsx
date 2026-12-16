import Link from "next/link";
import type { IdeaEbook } from "@/content/ejemplo";
import Encabezado from "../Encabezado";
import PieDePagina from "../PieDePagina";
import Creador from "./Creador";
import type { EbookGuardado } from "./guardado";

// La pantalla "Crear tu ebook". Puede empezar vacía o con una idea de la repisa.
export default function Pantalla({
  ideaInicial,
  guardado = null,
}: {
  ideaInicial: IdeaEbook | null;
  guardado?: EbookGuardado | null;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado enCrear />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-5 pb-20 md:px-8">
        {guardado ? (
          <div className="flex flex-col gap-4 pt-6 md:pt-10">
            <Link
              href="/mis-ebooks"
              className="self-start font-semibold text-morado hover:underline"
            >
              ← Volver a Mis ebooks
            </Link>
            <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl">
              Editar mi ebook
            </h1>
            <p className="max-w-2xl text-lg text-muted">
              Toca cualquier texto para cambiarlo. Cuando termines, guarda los
              cambios abajo.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 pt-6 md:pt-10">
            <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl">
              Tu ebook ideal está por llegar
            </h1>
            <p className="max-w-2xl text-lg text-muted">
              Escribe tu idea y mira cómo tu plantilla se arma sola mientras
              escribes. Después elige el diseño y cambia lo que quieras.
            </p>
          </div>
        )}

        <Creador
          ideaInicial={ideaInicial}
          guardado={guardado}
          key={guardado?.id ?? "nuevo"}
        />
      </main>

      <PieDePagina />
    </div>
  );
}
