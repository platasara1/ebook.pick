import { producto } from "@/content/producto";

export default function PieDePagina() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl items-center justify-between border-t border-border px-5 py-8 text-sm text-muted md:px-8">
      <span>© 2026 {producto.nombre}</span>
      <span>Hecho en NEXT</span>
    </footer>
  );
}
