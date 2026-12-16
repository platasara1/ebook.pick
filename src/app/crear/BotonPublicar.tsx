"use client";

import { useState, useTransition } from "react";
import { medir } from "@/lib/medir";
import { despublicarEbook, publicarEbook } from "./acciones";

const RECUERDO = "ebookpick-autor";

// Publicar o dejar de publicar un ebook. La primera vez pide un nombre de autor (un apodo).
export default function BotonPublicar({
  id,
  publicado: publicadoInicial = false,
  autor: autorInicial = null,
  pequeno = false,
}: {
  id: string;
  publicado?: boolean;
  autor?: string | null;
  pequeno?: boolean;
}) {
  const [publicado, setPublicado] = useState(publicadoInicial);
  const [autor, setAutor] = useState(autorInicial ?? "");
  const [pidiendo, setPidiendo] = useState(false);
  const [error, setError] = useState("");
  const [ocupado, empezar] = useTransition();

  const boton = pequeno
    ? "rounded-full border-[1.5px] px-3 py-1 text-sm font-semibold transition disabled:opacity-60"
    : "rounded-full border-[1.5px] px-6 py-3 font-semibold transition disabled:opacity-60";

  function publicar(nombre: string) {
    setError("");
    empezar(async () => {
      const r = await publicarEbook(id, nombre);
      if ("error" in r) return setError(r.error);
      localStorage.setItem(RECUERDO, nombre.trim());
      medir("ebook_publicado");
      setPublicado(true);
      setPidiendo(false);
    });
  }

  function despublicar() {
    setError("");
    empezar(async () => {
      const r = await despublicarEbook(id);
      if ("error" in r) return setError(r.error);
      setPublicado(false);
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      {publicado ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-amarillo/70 px-3 py-1 text-xs font-bold">
            Público 🌍
          </span>
          <button
            type="button"
            onClick={despublicar}
            disabled={ocupado}
            className={`${boton} border-border bg-white text-muted hover:border-foreground hover:text-foreground`}
          >
            {ocupado ? "Quitando…" : "Dejar de publicar"}
          </button>
        </div>
      ) : pidiendo ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            publicar(autor);
          }}
          className="flex w-full max-w-xs flex-col gap-2"
        >
          <label htmlFor={`autor-${id}`} className="text-sm font-semibold">
            Tu nombre de autor
          </label>
          <input
            id={`autor-${id}`}
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            maxLength={40}
            required
            autoFocus
            placeholder="Un apodo, no tu nombre real"
            className="w-full rounded-full border-[1.5px] border-border bg-white px-4 py-2 outline-none focus:border-morado"
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={ocupado}
              className={`${boton} border-morado bg-morado text-white hover:bg-morado/90`}
            >
              {ocupado ? "Publicando…" : "Publicar 🌍"}
            </button>
            <button
              type="button"
              onClick={() => setPidiendo(false)}
              className="px-2 text-sm font-semibold text-muted hover:text-foreground"
            >
              Cancelar
            </button>
          </div>
          <p className="text-xs text-muted">
            Así te verán los lectores en Leer.
          </p>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (!autor) setAutor(localStorage.getItem(RECUERDO) ?? "");
            setPidiendo(true);
          }}
          className={`${boton} border-morado bg-white text-morado hover:bg-morado hover:text-white`}
        >
          Publicar 🌍
        </button>
      )}
      {error && (
        <p role="alert" className="text-sm font-semibold text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}
