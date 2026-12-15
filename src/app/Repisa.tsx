import Link from "next/link";
import { ideas } from "@/content/ejemplo";

// Colores de los lomos: tonos pastel aesthetic.
const lomos = [
  { fondo: "#A592C9", texto: "#FFFFFF" },
  { fondo: "#F3C9B1", texto: "#3A3142" },
  { fondo: "#DCE4D3", texto: "#3A3142" },
  { fondo: "#5E5470", texto: "#F3C9B1" },
  { fondo: "#F1D3D8", texto: "#3A3142" },
  { fondo: "#E3DAF0", texto: "#5E4C85" },
  { fondo: "#C48B9F", texto: "#FFFFFF" },
];
const alturas = [226, 196, 246, 210, 184, 238, 202, 222, 190, 242, 206];
const anchos = [52, 44, 58, 48, 40, 54, 46, 50, 42, 56, 46];

// Una idea de cada temática, alternadas, para que la repisa se vea variada.
const elegidas = [0, 4, 8, 12, 16, 20, 1, 5, 9, 17, 21];

export default function Repisa() {
  return (
    <figure className="w-full min-w-0">
      <div className="overflow-x-auto pb-1 [scrollbar-width:none]">
        <div className="mx-auto flex w-max items-end gap-1.5 px-2">
          {elegidas.map((n, i) => {
            const idea = ideas[n];
            const color = lomos[i % lomos.length];
            return (
              <Link
                key={idea.titulo}
                href={`/crear/idea/${n}`}
                aria-label={`Empezar con la idea: ${idea.titulo}`}
                title={idea.titulo}
                className="lomo group relative flex items-center justify-center rounded-t-[4px] rounded-b-[2px] transition-transform hover:-translate-y-3 focus-visible:-translate-y-3"
                style={{
                  height: alturas[i],
                  width: anchos[i],
                  background: color.fondo,
                  color: color.texto,
                  animationDelay: `${i * 55}ms`,
                  boxShadow: "inset -6px 0 0 rgba(0,0,0,0.12), inset 3px 0 0 rgba(255,255,255,0.18)",
                }}
              >
                <span className="absolute inset-x-0 top-3 mx-auto h-0.5 w-3/5 rounded bg-current opacity-40" />
                <span
                  className="line-clamp-1 max-h-[85%] px-1 text-[12px] font-semibold leading-none"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {idea.titulo}
                </span>
                <span className="absolute inset-x-0 bottom-3 mx-auto h-0.5 w-3/5 rounded bg-current opacity-40" />
              </Link>
            );
          })}
        </div>
      </div>
      <div className="mx-auto h-3 w-full max-w-xl rounded-sm bg-foreground" />
      <div className="mx-auto h-2 w-[94%] max-w-[34rem] rounded-b-md bg-[#5e5470]" />
      <figcaption className="mt-4 text-center text-sm text-muted">
        Toca un libro y empieza con esa idea.
      </figcaption>
    </figure>
  );
}
