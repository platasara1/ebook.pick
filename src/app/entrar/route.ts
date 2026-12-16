import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Abre la pantalla de WorkOS para entrar con correo o con Google.
export async function GET() {
  redirect(await getSignInUrl());
}
