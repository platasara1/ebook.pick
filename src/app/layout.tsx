import type { Metadata } from "next";
import {
  Abril_Fatface,
  Bricolage_Grotesque,
  Caveat,
  Figtree,
  Pacifico,
  Playfair_Display,
  Quicksand,
} from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";

// Títulos con personalidad (Bricolage Grotesque) y texto fácil de leer (Figtree).
const titulos = Bricolage_Grotesque({
  variable: "--font-titulos",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const texto = Figtree({
  variable: "--font-texto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Para las plantillas estilo Canva: letra elegante con serifa y letra escrita a mano.
const elegante = Playfair_Display({
  variable: "--font-elegante",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});

const mano = Caveat({
  variable: "--font-mano",
  subsets: ["latin"],
  weight: ["500", "700"],
});

// Más letras para personalizar el ebook como en Canva.
const pacifico = Pacifico({
  variable: "--font-pacifico",
  subsets: ["latin"],
  weight: "400",
});
const abril = Abril_Fatface({
  variable: "--font-abril",
  subsets: ["latin"],
  weight: "400",
});
const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: producto.nombre,
  description: producto.titulo,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${titulos.variable} ${texto.variable} ${elegante.variable} ${mano.variable} ${pacifico.variable} ${abril.variable} ${quicksand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
