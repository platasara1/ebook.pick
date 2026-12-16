import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { producto } from "@/content/producto";
import { cargarEbook } from "../../acciones";
import Pantalla from "../../Pantalla";

export const metadata: Metadata = {
  title: `Mi ebook · ${producto.nombre}`,
};

// Abre un ebook guardado en "Mis ebooks". Solo su dueña o dueño lo puede ver.
async function Abrir({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const guardado = await cargarEbook(id);
  if (!guardado) notFound();
  return <Pantalla ideaInicial={null} guardado={guardado} />;
}

export default function EbookGuardado({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <p className="p-10 text-center font-mano text-2xl text-morado">
          Abriendo tu ebook…
        </p>
      }
    >
      <Abrir params={params} />
    </Suspense>
  );
}
