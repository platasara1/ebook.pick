"use client";

import { useEffect, useState } from "react";

// Si algo falla al entrar, lo decimos claro en vez de mostrar una pantalla de error.
export default function AvisoLogin() {
  const [fallo, setFallo] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFallo(
      new URLSearchParams(window.location.search).get("login") === "error",
    );
  }, []);
  if (!fallo) return null;
  return (
    <p role="alert" className="mx-auto w-full max-w-4xl px-5 md:px-8">
      <span className="block rounded-2xl bg-lila px-5 py-3 font-semibold text-morado">
        No pudimos terminar de abrir tu cuenta. Inténtalo otra vez con &ldquo;Mi
        cuenta&rdquo;.
      </span>
    </p>
  );
}
