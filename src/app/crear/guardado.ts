import type { ModeloPlantilla } from "@/content/ejemplo";
import type { DisenoId, ElementoEstilo, Estilo, Ebook } from "./Plantilla";

// Todo lo que guardamos de un ebook para poder abrirlo otra vez tal cual.
export type DatosEbook = {
  idea: string;
  temaId: string;
  ebook: Ebook;
  diseno: DisenoId;
  estilo: Estilo;
  colores: Partial<ModeloPlantilla["portada"]>;
  elementos: Record<string, ElementoEstilo>;
  textos: Record<string, string>;
};

export type EbookGuardado = { id: string; datos: DatosEbook };

export type ResumenEbook = {
  id: string;
  titulo: string;
  diseno: DisenoId;
  portada: ModeloPlantilla["portada"];
  actualizado: string;
};
