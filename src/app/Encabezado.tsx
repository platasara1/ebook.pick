import Link from "next/link";
import { producto } from "@/content/producto";
import AvisoLogin from "./AvisoLogin";

export default function Encabezado({ enCrear = false }: { enCrear?: boolean }) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-5 py-5 md:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-1.5 font-elegante text-[1.7rem] italic leading-none"
        >
          {producto.nombre}
          <span className="text-base not-italic text-morado" aria-hidden="true">
            ✦
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-semibold sm:gap-2">
          {enCrear ? (
            <>
              <Link
                href="/leer"
                className="whitespace-nowrap rounded-full px-2 py-2 text-muted hover:text-foreground"
              >
                Leer
              </Link>
              <a
                href="/mis-ebooks"
                className="whitespace-nowrap rounded-full px-2 py-2 text-muted hover:text-foreground"
              >
                Mis ebooks
              </a>
              <a
                href="/mi-cuenta"
                className="whitespace-nowrap rounded-full px-2 py-2 text-muted hover:text-foreground"
              >
                Mi cuenta
              </a>
            </>
          ) : (
            <>
              <Link
                href="/leer"
                className="whitespace-nowrap rounded-full px-2 py-2 text-muted hover:text-foreground"
              >
                Leer
              </Link>
              <Link
                href="/#como-funciona"
                className="hidden rounded-full px-4 py-2 text-muted hover:text-foreground sm:block"
              >
                Cómo funciona
              </Link>
              <Link
                href="/#entrar"
                className="whitespace-nowrap rounded-full border-[1.5px] border-foreground px-4 py-2 transition hover:bg-foreground hover:text-white"
              >
                Crear mi ebook
              </Link>
            </>
          )}
        </nav>
      </header>
      <AvisoLogin />
    </>
  );
}
