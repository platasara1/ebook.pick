import Link from "next/link";
import { signOut } from "@workos-inc/authkit-nextjs";
import { producto } from "@/content/producto";

export default function Encabezado({ enCrear = false }: { enCrear?: boolean }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      <Link href="/" className="flex items-baseline gap-1.5 font-elegante text-[1.7rem] italic leading-none">
        {producto.nombre}
        <span className="text-base not-italic text-morado" aria-hidden="true">
          ✦
        </span>
      </Link>
      <nav className="flex items-center gap-2 text-sm font-semibold">
        {enCrear ? (
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button type="submit" className="rounded-full px-4 py-2 text-muted hover:text-foreground">
              Cerrar sesión
            </button>
          </form>
        ) : (
          <>
            <a href="#como-funciona" className="hidden rounded-full px-4 py-2 text-muted hover:text-foreground sm:block">
              Cómo funciona
            </a>
            <a
              href="#entrar"
              className="rounded-full border-[1.5px] border-foreground px-4 py-2 transition hover:bg-foreground hover:text-white"
            >
              Entrar
            </a>
          </>
        )}
      </nav>
    </header>
  );
}
