import { handleAuth } from "@workos-inc/authkit-nextjs";

// WorkOS trae a la persona de vuelta aquí después de entrar, y la llevamos a crear su ebook.
export const GET = handleAuth({ returnPathname: "/crear" });
