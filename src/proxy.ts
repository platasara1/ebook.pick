import type { NextRequest } from "next/server";
import { authkit, handleAuthkitHeaders } from "@workos-inc/authkit-nextjs";

// El "portero" de ebook.pick: revisa si la persona ya entró con su cuenta.
// Sin cuenta solo se ve la pantalla de inicio; con cuenta pasa directo a crear su ebook.
export default async function proxy(request: NextRequest) {
  const { session, headers } = await authkit(request);
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/crear") && !session.user) {
    return handleAuthkitHeaders(request, headers, { redirect: "/#entrar" });
  }
  if (pathname === "/" && session.user) {
    return handleAuthkitHeaders(request, headers, { redirect: "/crear" });
  }
  return handleAuthkitHeaders(request, headers);
}

export const config = { matcher: ["/", "/crear/:path*"] };
