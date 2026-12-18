"use client";

import { useEffect } from "react";
import { medir } from "@/lib/medir";
import {
  EstiloContext,
  Paginas,
  Portada,
  estiloInicial,
  type Ebook,
} from "../crear/Plantilla";
import type { DatosLectura } from "../crear/guardado";
import Escuchar from "./Escuchar";

const nada = () => {};

// Muestra un ebook publicado tal como lo diseñó su autor, pero sin nada para editar.
export default function LectorEbook({ datos }: { datos: DatosLectura }) {
  useEffect(() => {
    medir("ebook_leido", { diseno: datos.diseno });
  }, [datos.diseno]);

  const ebook: Ebook = {
    ...datos.ebook,
    modelo: {
      ...datos.ebook.modelo,
      portada: { ...datos.ebook.modelo.portada, ...datos.colores },
    },
  };

  return (
    <EstiloContext.Provider
      value={{
        ...estiloInicial,
        ...datos.estilo,
        elementos: datos.elementos ?? {},
        textos: datos.textos ?? {},
        seleccionado: null,
        soloLectura: true,
      }}
    >
      <div className="flex flex-col items-center gap-10">
        <Escuchar ebook={ebook} />
        <div className="w-full max-w-[20rem]">
          <Portada
            ebook={ebook}
            diseno={datos.diseno}
            cambiar={nada}
            imagen={null}
          />
        </div>
        <div className="w-full">
          <Paginas
            ebook={ebook}
            diseno={datos.diseno}
            cambiar={nada}
            cambiarCapitulo={nada}
            agregarCapitulo={nada}
            agregarPagina={nada}
            quitarCapitulo={nada}
            cambiarImagen={nada}
          />
        </div>
      </div>
    </EstiloContext.Provider>
  );
}
