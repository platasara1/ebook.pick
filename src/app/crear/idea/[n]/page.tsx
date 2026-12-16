import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ideas } from "@/content/ejemplo";
import { producto } from "@/content/producto";
import Pantalla from "../../Pantalla";

// Cada libro de la repisa abre /crear/idea/N con esa idea ya escrita.
export function generateStaticParams() {
  return ideas.map((_, n) => ({ n: String(n) }));
}

export const metadata: Metadata = {
  title: `Crea tu ebook · ${producto.nombre}`,
};

export default async function CrearConIdea({
  params,
}: {
  params: Promise<{ n: string }>;
}) {
  const { n } = await params;
  const idea = ideas[Number(n)];
  if (!idea) notFound();
  return <Pantalla ideaInicial={idea} />;
}
