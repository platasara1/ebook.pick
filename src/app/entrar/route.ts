import type { NextRequest } from "next/server";
import { getSignInUrl } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";

// Abre la pantalla de WorkOS para entrar.
// ?correo=... llega con el correo ya escrito; ?con=google va directo a Google.
export async function GET(request: NextRequest) {
  const correo = request.nextUrl.searchParams.get("correo")?.trim() || undefined;
  const conGoogle = request.nextUrl.searchParams.get("con") === "google";

  const url = new URL(await getSignInUrl({ loginHint: correo, returnTo: "/mi-cuenta" }));
  if (conGoogle) url.searchParams.set("provider", "GoogleOAuth");
  redirect(url.toString());
}
