import type { NextRequest } from "next/server";
import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Abre la pantalla de WorkOS para entrar.
// ?correo=... llega con el correo ya escrito; ?con=google va directo a Google.
export async function GET(request: NextRequest) {
  const correo =
    request.nextUrl.searchParams.get("correo")?.trim() || undefined;
  const conGoogle = request.nextUrl.searchParams.get("con") === "google";

  // Si tocó una idea antes de entrar, volvemos a esa idea. Si no, a crear.
  const guardado = request.cookies.get("volver")?.value;
  const volver =
    guardado && /^\/crear\/idea\/\d+$/.test(guardado) ? guardado : "/crear";
  (await cookies()).delete("volver");

  const url = new URL(
    await getSignInUrl({ loginHint: correo, returnTo: volver }),
  );
  if (conGoogle) {
    url.searchParams.set("provider", "GoogleOAuth");
    // WorkOS no acepta "screen_hint" cuando se entra directo con Google.
    url.searchParams.delete("screen_hint");
  }
  redirect(url.toString());
}
