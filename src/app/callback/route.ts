import { handleAuth } from "@workos-inc/authkit-nextjs";
import { NextResponse, type NextRequest } from "next/server";

// WorkOS trae a la persona de vuelta aquí después de entrar.
export const GET = handleAuth({
  returnPathname: "/mi-cuenta",
  onError: ({ error, request }: { error?: unknown; request: NextRequest }) => {
    // Queda guardado en los registros de Vercel para saber qué falló.
    console.error("[login] No se pudo terminar de entrar:", error);
    return NextResponse.redirect(new URL("/?login=error", request.url));
  },
});
