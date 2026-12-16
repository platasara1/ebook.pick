import { authkitProxy } from "@workos-inc/authkit-nextjs";

// El "portero" de ebook.pick: solo vigila la página privada "Mi cuenta".
// El resto de la página sigue abierta para todos.
export default authkitProxy();

export const config = { matcher: ["/mi-cuenta/:path*"] };
