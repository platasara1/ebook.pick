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

export type EbookGuardado = {
  id: string;
  datos: DatosEbook;
  publicado?: boolean;
  autor?: string | null;
};

// Lo que se comparte de un ebook publicado: nunca el correo ni la cuenta de quien lo hizo.
export type DatosLectura = Pick<
  DatosEbook,
  "ebook" | "diseno" | "estilo" | "colores" | "elementos" | "textos"
>;

export type EbookPublico = {
  id: string;
  titulo: string;
  autor: string;
  diseno: DisenoId;
  portada: ModeloPlantilla["portada"];
};

export type ResumenEbook = {
  id: string;
  titulo: string;
  diseno: DisenoId;
  portada: ModeloPlantilla["portada"];
  actualizado: string;
  publicado: boolean;
  autor: string | null;
};
