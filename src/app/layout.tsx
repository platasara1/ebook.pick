import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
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

export const metadata: Metadata = {
  title: producto.nombre,
  description: producto.titulo,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${titulos.variable} ${texto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
