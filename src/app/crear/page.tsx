import type { Metadata } from "next";
import Link from "next/link";
import { producto } from "@/content/producto";
import Creador from "./Creador";

export const metadata: Metadata = {
  title: `Crea tu ebook · ${producto.nombre}`,
};

export default function Crear() {
  const { principal, secundario } = producto.colores;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-xl font-extrabold tracking-tight" style={{ color: principal }}>
          {producto.nombre}
        </Link>
        <Link
          href="/"
          className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted transition hover:text-foreground"
        >
          Volver al inicio
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 pb-16">
        <div className="flex flex-col items-start gap-4 pt-6">
          <span
            className="rounded-full px-4 py-1 text-sm font-semibold"
            style={{ background: secundario, color: "#1e1033" }}
          >
            Ayúdate con Claude ✨
          </span>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Tu ebook ideal está por llegar
          </h1>
          <p className="text-lg text-muted">
            Escribe tu idea, elige la temática y te armamos una plantilla básica que puedes editar.
          </p>
        </div>

        <Creador />
      </main>

      <footer className="mx-auto flex w-full max-w-4xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
