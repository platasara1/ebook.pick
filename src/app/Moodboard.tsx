import Link from "next/link";
import { ideas, modelos } from "@/content/ejemplo";

// La "mesa de moodboard" de la portada: mini portadas de ebooks puestas como fotos,
// con cintas y una notita. Cada una abre la pantalla de crear con esa idea.

const CREMA = "#fffdfa";

// Una idea de cada temática: cocina, negocios, salud, personal y marketing.
const piezas = [
  { idea: 4, left: "0%", top: "5%", giro: -7, z: 1, adorno: "cinta" },
  { idea: 0, left: "30%", top: "0%", giro: 4, z: 2, adorno: "marco" },
  { idea: 8, left: "57%", top: "8%", giro: 8, z: 3, adorno: "mancha" },
  { idea: 20, left: "7%", top: "44%", giro: 5, z: 4, adorno: "polaroid" },
  { idea: 16, left: "49%", top: "43%", giro: -5, z: 5, adorno: "arco" },
] as const;

export default function Moodboard() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[32rem]">
      {piezas.map((p, i) => {
        const idea = ideas[p.idea];
        const modelo = modelos.find((m) => m.id === idea.temaId) ?? modelos[0];
        const { fondo, acento, texto } = modelo.portada;
        return (
          <Link
            key={idea.titulo}
            href={`/crear/idea/${p.idea}`}
            aria-label={`Empezar con la idea: ${idea.titulo}`}
            className="posar group absolute w-[40%]"
            style={
              {
                left: p.left,
                top: p.top,
                zIndex: p.z,
                "--giro": `${p.giro}deg`,
                animationDelay: `${i * 90}ms`,
              } as React.CSSProperties
            }
          >
            <span
              className={`relative flex aspect-[3/4] flex-col gap-1.5 overflow-hidden rounded-[6px] p-3 shadow-[0_14px_30px_-14px_rgba(58,49,66,0.45)] transition-transform duration-200 group-hover:-translate-y-2 group-focus-visible:-translate-y-2 md:p-4 ${
                p.adorno === "polaroid" ? "bg-white pb-8" : ""
              }`}
              style={
                p.adorno === "polaroid"
                  ? undefined
                  : { background: fondo, color: texto }
              }
            >
              {p.adorno === "polaroid" ? (
                <>
                  <span
                    className="flex flex-1 items-center justify-center text-4xl"
                    style={{ background: fondo }}
                    aria-hidden="true"
                  >
                    {modelo.emoji}
                  </span>
                  <span className="absolute inset-x-3 bottom-1.5 line-clamp-1 text-center font-mano text-lg text-[#3a3142]">
                    {idea.titulo}
                  </span>
                </>
              ) : (
                <>
                  {p.adorno === "marco" && (
                    <span
                      className="pointer-events-none absolute inset-2 border opacity-40"
                      style={{ borderColor: texto }}
                    />
                  )}
                  {p.adorno === "mancha" && (
                    <span
                      className="absolute -right-8 -top-8 h-24 w-24 opacity-60"
                      style={{
                        background: acento,
                        borderRadius: "60% 40% 55% 45% / 55% 45% 60% 40%",
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative font-mano text-base leading-none opacity-80 md:text-lg">
                    {modelo.tema.toLowerCase()}
                  </span>
                  <span
                    className={`relative line-clamp-3 font-elegante text-[0.95rem] leading-tight md:text-lg ${
                      i < 2 ? "max-w-[72%]" : ""
                    }`}
                  >
                    {idea.titulo}
                  </span>
                  {p.adorno === "arco" && (
                    <span
                      className="mx-auto mt-auto flex aspect-[4/5] w-[45%] items-center justify-center rounded-t-full text-2xl"
                      style={{ background: `${acento}99` }}
                      aria-hidden="true"
                    >
                      {modelo.emoji}
                    </span>
                  )}
                </>
              )}
            </span>
            {p.adorno === "cinta" && (
              <span
                className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 opacity-90"
                style={{
                  background: `repeating-linear-gradient(45deg, ${acento}, ${acento} 4px, ${CREMA} 4px, ${CREMA} 7px)`,
                }}
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}

      {/* Notita escrita a mano */}
      <p
        className="pointer-events-none absolute -top-5 right-0 z-10 -rotate-3 bg-amarillo px-4 py-2 font-mano text-xl leading-tight text-foreground shadow-[0_8px_18px_-10px_rgba(58,49,66,0.5)] md:text-2xl"
        aria-hidden="true"
      >
        toca una idea
        <br />y empieza ✦
      </p>
    </div>
  );
}
