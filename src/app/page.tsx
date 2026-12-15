import Link from "next/link";
import { producto } from "@/content/producto";
import Encabezado from "./Encabezado";
import PieDePagina from "./PieDePagina";
import PreguntaleAClaude from "./PreguntaleAClaude";
import Repisa from "./Repisa";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />

      <main className="flex flex-1 flex-col">
        {/* Portada: el titular y la repisa de ideas */}
        <section className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-16 pt-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:px-8 md:pb-24 md:pt-14">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-[2.5rem] font-extrabold leading-[1.04] md:text-[3.6rem]">
              {producto.titulo}
            </h1>
            <p className="max-w-[34rem] text-lg leading-relaxed text-muted md:text-xl">
              {producto.subtitulo}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/crear"
                className="rounded-full bg-morado px-8 py-4 text-lg font-bold text-white shadow-[0_6px_0_#4C1D95] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#4C1D95]"
              >
                {producto.botonPrincipal}
              </Link>
              <a href="#como-funciona" className="font-semibold text-foreground underline decoration-amarillo decoration-4 underline-offset-4">
                Ver cómo funciona
              </a>
            </div>
          </div>
          <Repisa />
        </section>

        {/* Cómo funciona, como el índice de un libro */}
        <section id="como-funciona" className="bg-card py-16 md:py-24">
          <div className="mx-auto w-full max-w-3xl px-5 md:px-8">
            <h2 className="mb-10 text-3xl font-extrabold md:text-5xl">Cómo funciona</h2>
            <ol className="flex flex-col gap-8">
              {producto.pasos.map((paso, i) => (
                <li key={paso.titulo}>
                  <div className="flex items-baseline gap-3 font-titulos text-xl font-bold md:text-2xl">
                    <span>{paso.titulo}</span>
                    <span className="puntos" aria-hidden="true" />
                    <span className="text-morado">{i + 1}</span>
                  </div>
                  <p className="mt-2 max-w-xl text-muted">{paso.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Por qué usarlo */}
        <section className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="mb-12 text-3xl font-extrabold md:text-5xl">Por qué usarlo</h2>
          <div className="grid gap-10 md:grid-cols-3 md:gap-12">
            {producto.beneficios.map((b) => (
              <div key={b.titulo}>
                <h3 className="mb-3 text-2xl font-bold leading-snug">
                  <span className="marcador">{b.titulo}</span>
                </h3>
                <p className="text-lg leading-relaxed text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Llamado final */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8">
          <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-morado px-7 py-12 text-white md:flex-row md:items-center md:justify-between md:px-14 md:py-16">
            <div>
              <h2 className="text-3xl font-extrabold md:text-4xl">Tu ebook ideal está por llegar</h2>
              <p className="mt-3 max-w-lg text-lg text-white/85">
                Escribe tu idea y ebook.pick te ayuda a convertirla en tu próximo ebook.
              </p>
            </div>
            <Link
              href="/crear"
              className="shrink-0 rounded-full bg-amarillo px-8 py-4 text-lg font-bold text-foreground shadow-[0_6px_0_#CA8A04] transition hover:translate-y-0.5 hover:shadow-[0_4px_0_#CA8A04]"
            >
              {producto.botonPrincipal}
            </Link>
          </div>
        </section>
      </main>

      <PieDePagina />
      <PreguntaleAClaude />
    </div>
  );
}
