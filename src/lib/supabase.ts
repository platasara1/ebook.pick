import "server-only";
import { createClient } from "@supabase/supabase-js";

// Supabase es la memoria de ebook.pick. Solo el servidor habla con él, con la clave secreta.
export function supabaseServidor() {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave)
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SECRET_KEY");
  return createClient(url, clave, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
