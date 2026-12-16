import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { signOut, withAuth } from "@workos-inc/authkit-nextjs";
import Encabezado from "../Encabezado";
import PieDePagina from "../PieDePagina";
import { producto } from "@/content/producto";

export const metadata: Metadata = {
  title: `Mi cuenta · ${producto.nombre}`,
};

async function MiCuenta() {
  // Si no ha entrado, WorkOS la lleva a iniciar sesión.
  const { user } = await withAuth({ ensureSignedIn: true });
  const nombre = user.firstName || user.email.split("@")[0];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[2.5rem] leading-[1.05] md:text-6xl">
        Hola, {nombre}
      </h1>
      <p className="max-w-xl text-lg text-muted">
        Esta es tu cuenta en {producto.nombre}. Entraste con{" "}
        <strong className="text-foreground">{user.email}</strong>.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/mis-ebooks" className="boton-principal text-lg">
          Ver Mis ebooks 📚
        </Link>
        <Link
          href="/crear"
          className="rounded-full border-[1.5px] border-foreground bg-white px-5 py-2.5 font-semibold transition hover:bg-foreground hover:text-white"
        >
          Crear un ebook ✦
        </Link>
        <form
          action={async () => {
            "use server";
            await signOut();
          }}
        >
          <button
            type="submit"
            className="rounded-full border-[1.5px] border-border bg-white/70 px-5 py-2.5 font-semibold text-muted transition hover:border-morado hover:text-foreground"
          >
            Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Pagina() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado enCrear />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-5 pb-20 pt-6 md:px-8 md:pt-10">
        <Suspense
          fallback={
            <p className="font-mano text-2xl text-morado">
              Abriendo tu cuenta…
            </p>
          }
        >
          <MiCuenta />
        </Suspense>
      </main>
      <PieDePagina />
    </div>
  );
}
