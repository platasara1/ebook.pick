import type { Metadata } from "next";
import { producto } from "@/content/producto";
import Pantalla from "./Pantalla";

export const metadata: Metadata = {
  title: `Crea tu ebook · ${producto.nombre}`,
};

export default function Crear() {
  return <Pantalla ideaInicial={null} />;
}
