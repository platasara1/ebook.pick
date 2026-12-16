import "server-only";
import { supabaseServidor } from "./supabase";
import type {
  DatosEbook,
  DatosLectura,
  EbookPublico,
} from "@/app/crear/guardado";

const esId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);

// Los ebooks que sus autores decidieron publicar. Cualquiera los puede ver, sin cuenta.
export async function listarPublicos(): Promise<EbookPublico[]> {
  const { data, error } = await supabaseServidor()
    .from("ebooks")
    .select(
      "id, titulo, diseno, autor, portada:datos->ebook->modelo->portada, colores:datos->colores",
    )
    .eq("publicado", true)
    .order("publicado_en", { ascending: false })
    .limit(60);
  if (error) throw error;
  return (data ?? []).map((f) => ({
    id: f.id,
    titulo: f.titulo,
    diseno: f.diseno,
    autor: f.autor ?? "Anónimo",
    portada: {
      ...(f.portada as EbookPublico["portada"]),
      ...(f.colores as object),
    },
  }));
}

export async function leerPublico(
  id: string,
): Promise<{
  id: string;
  titulo: string;
  autor: string;
  datos: DatosLectura;
} | null> {
  if (!esId(id)) return null;
  const { data } = await supabaseServidor()
    .from("ebooks")
    .select("id, titulo, autor, datos")
    .eq("id", id)
    .eq("publicado", true)
    .maybeSingle();
  if (!data) return null;
  const d = data.datos as DatosEbook;
  const autor = data.autor ?? "Anónimo";
  return {
    id: data.id,
    titulo: data.titulo,
    autor,
    // Solo lo necesario para leerlo; en la portada va el nombre de autor que eligió.
    datos: {
      ebook: { ...d.ebook, autor },
      diseno: d.diseno,
      estilo: d.estilo,
      colores: d.colores,
      elementos: d.elementos,
      textos: d.textos,
    },
  };
}
