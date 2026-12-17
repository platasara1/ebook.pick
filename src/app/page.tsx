import Link from "next/link";
import { producto } from "@/content/producto";
import BotonGenerarIdeas from "./BotonGenerarIdeas";
import Encabezado from "./Encabezado";
import Entrar from "./Entrar";
import Moodboard from "./Moodboard";
import AsesorVoz from "./AsesorVoz";
import PieDePagina from "./PieDePagina";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Encabezado />

      <main className="flex flex-1 flex-col">
        {/* Portada: el titular y la mesa de moodboard con ideas */}
        <section className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-20 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:px-8 md:pb-28 md:pt-12">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-[2.6rem] leading-[1.04] md:text-[4rem]">
              {producto.titulo}
            </h1>
            <p className="max-w-[32rem] text-lg leading-relaxed text-muted">
              {producto.subtitulo}
            </p>
            <Entrar />
            <div className="flex w-full max-w-sm flex-col gap-2 rounded-[2rem] bg-lila px-6 py-5">
              <p className="font-semibold">¿Solo quieres leer?</p>
              <Link
                href="/leer"
                className="flex w-full items-center justify-center rounded-full border-[1.5px] border-morado bg-white px-5 py-3 font-semibold text-morado transition hover:bg-morado hover:text-white"
              >
                Entrar como lector 📖
              </Link>
              <p className="text-center text-xs text-muted">
                Sin cuenta: lee los ebooks que publica la comunidad.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <a
                href="#como-funciona"
                className="font-semibold underline decoration-amarillo decoration-[3px] underline-offset-[6px] hover:decoration-morado"
              >
                Ver cómo funciona
              </a>
            </div>
          </div>
          <Moodboard />
        </section>

        {/* Cómo funciona: tres pasos en orden */}
        <section
          id="como-funciona"
          className="mx-auto w-full max-w-6xl px-5 md:px-8"
        >
          <div className="rounded-[2.5rem] bg-lila px-6 py-14 md:px-14 md:py-20">
            <h2 className="text-[2.2rem] leading-tight md:text-5xl">
              Cómo funciona
            </h2>
            <ol className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-12">
              {producto.pasos.map((paso, i) => (
                <li key={paso.titulo} className="flex flex-col gap-2">
                  <span
                    className="font-mano text-5xl leading-none text-morado"
                    aria-hidden="true"
                  >
                    {i + 1}.
                  </span>
                  <h3 className="text-2xl">{paso.titulo}</h3>
                  <p className="max-w-[22rem] leading-relaxed text-muted">
                    {paso.texto}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Por qué usarlo */}
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-20 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16 md:px-8 md:py-28">
          <h2 className="text-[2.2rem] leading-tight md:text-5xl">
            Por qué usarlo
          </h2>
          <ul className="flex flex-col gap-10">
            {producto.beneficios.map((b) => (
              <li
                key={b.titulo}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4"
              >
                <span className="pt-1 text-xl text-morado" aria-hidden="true">
                  ✦
                </span>
                <div>
                  <h3 className="text-2xl md:text-[1.75rem]">{b.titulo}</h3>
                  <p className="mt-2 max-w-[34rem] text-lg leading-relaxed text-muted">
                    {b.texto}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Llamado final, dentro de un arco como el diseño "Arco" */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-5 rounded-t-full bg-[#f6dccb] px-8 pb-14 pt-28 text-center md:pt-32">
            <span className="text-2xl text-morado" aria-hidden="true">
              ✦
            </span>
            <h2 className="text-[2rem] leading-tight md:text-[2.6rem]">
              Tu ebook ideal está por llegar
            </h2>
            <p className="max-w-sm text-lg text-muted">
              Escribe tu idea y ebook.pick te ayuda a convertirla en tu próximo
              ebook.
            </p>
            <BotonGenerarIdeas texto={producto.botonPrincipal} />
          </div>
        </section>
      </main>

      <PieDePagina />
      <AsesorVoz />
    </div>
  );
}
