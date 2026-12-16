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
      "id, titulo, diseno, actualizado, publicado, autor, portada:datos->ebook->modelo->portada, colores:datos->colores",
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
    publicado: f.publicado,
    autor: f.autor,
  }));
}

export async function cargarEbook(id: string): Promise<EbookGuardado | null> {
  if (!esId(id)) return null;
  const userId = await usuario();
  const { data } = await supabaseServidor()
    .from("ebooks")
    .select("id, datos, publicado, autor")
    .eq("id", id)
    .eq("user_id", userId)
    .maybeSingle();
  return data
    ? {
        id: data.id,
        datos: data.datos as DatosEbook,
        publicado: data.publicado,
        autor: data.autor,
      }
    : null;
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

// Publicar: el ebook aparece en "Leer" con el nombre de autor que la persona eligió.
export async function publicarEbook(
  id: string,
  autor: string,
): Promise<{ ok: true } | { error: string }> {
  const nombre = autor.replace(/\s+/g, " ").trim();
  if (nombre.length < 2 || nombre.length > 40)
    return { error: "Tu nombre de autor debe tener entre 2 y 40 letras." };
  if (nombre.includes("@")) return { error: "Usa un apodo, no tu correo." };
  if (!esId(id)) return { error: "No encontramos ese ebook." };
  try {
    const userId = await usuario();
    const { data, error } = await supabaseServidor()
      .from("ebooks")
      .update({
        publicado: true,
        autor: nombre,
        publicado_en: new Date().toISOString(),
      })
      .eq("id", id)
      .eq("user_id", userId)
      .select("id");
    if (error) throw error;
    if (!data?.length) return { error: "Primero guarda tu ebook." };
    revalidatePath("/mis-ebooks");
    revalidatePath("/leer");
    return { ok: true };
  } catch (e) {
    console.error("[ebooks] No se pudo publicar:", e);
    return { error: "No pudimos publicar tu ebook. Inténtalo otra vez." };
  }
}

export async function despublicarEbook(
  id: string,
): Promise<{ ok: true } | { error: string }> {
  if (!esId(id)) return { error: "No encontramos ese ebook." };
  try {
    const userId = await usuario();
    const { error } = await supabaseServidor()
      .from("ebooks")
      .update({ publicado: false })
      .eq("id", id)
      .eq("user_id", userId);
    if (error) throw error;
    revalidatePath("/mis-ebooks");
    revalidatePath("/leer");
    return { ok: true };
  } catch (e) {
    console.error("[ebooks] No se pudo despublicar:", e);
    return { error: "No pudimos quitarlo de Leer. Inténtalo otra vez." };
  }
}
