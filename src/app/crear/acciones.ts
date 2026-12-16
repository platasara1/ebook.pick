"use server";

import { withAuth } from "@workos-inc/authkit-nextjs";
import { revalidatePath } from "next/cache";
import { supabaseServidor } from "@/lib/supabase";
import type { DatosEbook, EbookGuardado, ResumenEbook } from "./guardado";

const esId = (id: string) => /^[0-9a-f-]{36}$/i.test(id);

// Quién está usando la app. Cada ebook se guarda y se lee solo a nombre de esta persona.
async function usuario() {
  const { user } = await withAuth();
  if (!user) throw new Error("Tienes que entrar con tu cuenta.");
  return user.id;
}

export async function guardarEbook(
  id: string | null,
  datos: DatosEbook,
): Promise<{ id: string } | { error: string }> {
  try {
    const userId = await usuario();
    if (JSON.stringify(datos).length > 400_000)
      return { error: "Tu ebook es muy largo para guardarlo." };
    const fila = {
      titulo: (datos.ebook?.titulo || "Mi ebook").slice(0, 200),
      diseno: String(datos.diseno || "clasico").slice(0, 40),
      datos,
      actualizado: new Date().toISOString(),
    };
    const db = supabaseServidor();

    if (id && esId(id)) {
      const { data } = await db
        .from("ebooks")
        .update(fila)
        .eq("id", id)
        .eq("user_id", userId)
        .select("id");
      if (data?.length) {
        revalidatePath("/mis-ebooks");
        return { id };
      }
    }
    const { data, error } = await db
      .from("ebooks")
      .insert({ ...fila, user_id: userId })
      .select("id")
      .single();
    if (error || !data) throw error ?? new Error("Sin respuesta");
    revalidatePath("/mis-ebooks");
    return { id: data.id };
  } catch (e) {
    console.error("[ebooks] No se pudo guardar:", e);
    return { error: "No pudimos guardar tu ebook. Inténtalo otra vez." };
  }
}

export async function listarEbooks(): Promise<ResumenEbook[]> {
  const userId = await usuario();
  const { data, error } = await supabaseServidor()
    .from("ebooks")
    .select(
      "id, titulo, diseno, actualizado, portada:datos->ebook->modelo->portada, colores:datos->colores",
    )
    .eq("user_id", userId)
    .order("actualizado", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((f) => ({
    id: f.id,
    titulo: f.titulo,
    diseno: f.diseno,
    portada: {
      ...(f.portada as ResumenEbook["portada"]),
      ...(f.colores as object),
    },
    actualizado: f.actualizado,
  }));
}

export async function cargarEbook(id: string): Promise<EbookGuardado | null> {
  if (!esId(id)) return null;
  const userId = await usuario();
  const { data } = await supabaseServidor()
    .from("ebooks")
    .select("id, datos")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();
  return data ? { id: data.id, datos: data.datos as DatosEbook } : null;
}

export async function borrarEbook(id: string) {
  if (!esId(id)) return;
  const userId = await usuario();
  await supabaseServidor()
    .from("ebooks")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);
  revalidatePath("/mis-ebooks");
}
