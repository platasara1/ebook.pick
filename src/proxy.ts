import type { NextRequest } from "next/server";
import { authkit, handleAuthkitHeaders } from "@workos-inc/authkit-nextjs";

// El "portero" de ebook.pick: primero entras con tu cuenta y después pasas a crear tu ebook.
export default async function proxy(request: NextRequest) {
  const { session, headers } = await authkit(request);
  const { pathname } = request.nextUrl;

  // Sin cuenta, solo se ve la pantalla de inicio con el cuadro para entrar.
  if (
    (pathname.startsWith("/crear") || pathname.startsWith("/mis-ebooks")) &&
    !session.user
  ) {
    const respuesta = handleAuthkitHeaders(request, headers, {
      redirect: "/#entrar",
    });
    // Recordamos la idea que tocó para llevarla ahí después de entrar.
    if (pathname.startsWith("/crear/idea/")) {
      respuesta.cookies.set("volver", pathname, {
        path: "/",
        maxAge: 60 * 30,
        httpOnly: true,
        sameSite: "lax",
      });
    }
    return respuesta;
  }
  // Con cuenta, la pantalla de inicio te lleva directo a crear.
  if (pathname === "/" && session.user) {
    return handleAuthkitHeaders(request, headers, { redirect: "/crear" });
  }
  return handleAuthkitHeaders(request, headers);
}

export const config = {
  matcher: ["/", "/crear/:path*", "/mi-cuenta/:path*", "/mis-ebooks/:path*"],
};
