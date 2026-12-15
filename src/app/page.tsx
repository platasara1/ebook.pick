import { producto } from "@/content/producto";

function Libros({ principal, secundario }: { principal: string; secundario: string }) {
  return (
    <svg viewBox="0 0 240 200" className="w-full max-w-sm" aria-hidden="true">
      <ellipse cx="120" cy="182" rx="100" ry="10" fill={principal} opacity="0.12" />
      <rect x="30" y="130" width="180" height="40" rx="6" fill={principal} />
      <rect x="38" y="138" width="164" height="6" rx="3" fill="#fff" opacity="0.5" />
      <rect x="50" y="92" width="150" height="38" rx="6" fill={secundario} />
      <rect x="58" y="100" width="134" height="5" rx="2.5" fill="#fff" opacity="0.6" />
      <rect x="70" y="56" width="110" height="36" rx="6" fill="#fff" stroke={principal} strokeWidth="4" />
      <rect x="82" y="68" width="60" height="5" rx="2.5" fill={principal} opacity="0.5" />
      <path d="M190 20 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 z" fill={secundario} />
      <path d="M44 40 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 z" fill={principal} opacity="0.7" />
    </svg>
  );
}

export default function Home() {
  const { principal, secundario } = producto.colores;

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-xl font-extrabold tracking-tight" style={{ color: principal }}>
          {producto.nombre}
        </span>
        <a
          href="#como-funciona"
          className="rounded-full border border-border px-5 py-2 text-sm font-semibold text-muted transition hover:text-foreground"
        >
          Cómo funciona
        </a>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        {/* Portada */}
        <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-24">
          <div className="flex flex-col items-start gap-7">
            <span
              className="rounded-full px-4 py-1 text-sm font-semibold"
              style={{ background: secundario, color: "#1e1033" }}
            >
              Ayúdate con Claude ✨
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {producto.titulo}
            </h1>
            <p className="text-lg text-muted md:text-xl">{producto.subtitulo}</p>
            <a
              href="#como-funciona"
              className="rounded-full px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.03]"
              style={{ background: principal }}
            >
              {producto.botonPrincipal}
            </a>
          </div>
          <div className="flex justify-center">
            <Libros principal={principal} secundario={secundario} />
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="py-16">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Cómo funciona</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div key={paso.titulo} className="rounded-2xl border border-border bg-card p-7 shadow-sm">
                <span
                  className="mb-5 flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-white"
                  style={{ background: principal }}
                >
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Beneficios */}
        <section className="py-16">
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Por qué usarlo</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {producto.beneficios.map((b) => (
              <div
                key={b.titulo}
                className="rounded-2xl border-t-4 bg-card p-7 shadow-sm"
                style={{ borderTopColor: secundario }}
              >
                <h3 className="mb-2 text-xl font-semibold">{b.titulo}</h3>
                <p className="text-muted">{b.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Llamado final */}
        <section
          className="my-16 flex flex-col items-center gap-6 rounded-3xl px-6 py-14 text-center text-white"
          style={{ background: principal }}
        >
          <h2 className="text-3xl font-bold md:text-4xl">Tu ebook ideal está por llegar</h2>
          <p className="max-w-xl text-lg opacity-90">
            Escribe tu idea y deja que ebook.pick te ayude a convertirla en tu próximo ebook.
          </p>
          <a
            href="#como-funciona"
            className="rounded-full px-8 py-4 text-lg font-bold shadow-lg transition hover:scale-[1.03]"
            style={{ background: secundario, color: "#1e1033" }}
          >
            {producto.botonPrincipal}
          </a>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-6 py-8 text-sm text-muted">
        <span>© 2026 {producto.nombre}</span>
        <span>Hecho en NEXT</span>
      </footer>
    </div>
  );
}
