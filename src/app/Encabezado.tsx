import Link from "next/link";
import { producto } from "@/content/producto";

export default function Encabezado({ enCrear = false }: { enCrear?: boolean }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      <Link href="/" className="font-titulos text-2xl font-extrabold tracking-tight text-morado">
        {producto.nombre}
      </Link>
      <nav className="flex items-center gap-2 text-sm font-semibold">
        {enCrear ? (
          <Link href="/" className="rounded-full px-4 py-2 text-muted hover:text-foreground">
            Volver al inicio
          </Link>
        ) : (
          <>
            <a href="#como-funciona" className="hidden rounded-full px-4 py-2 text-muted hover:text-foreground sm:block">
              Cómo funciona
            </a>
            <Link href="/crear" className="rounded-full bg-foreground px-4 py-2 text-white hover:bg-morado">
              Crear mi ebook
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
