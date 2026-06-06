import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // PSP requiere SharedArrayBuffer. Para que funcione dentro de un iframe,
  // TANTO la página padre (/play/) como el iframe (/embed/) deben tener
  // los headers COOP/COEP. De lo contrario el iframe no puede acceder a
  // SharedArrayBuffer aunque el embed los tenga.
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/embed/") || pathname.startsWith("/play/")) {
    response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
    response.headers.set("Cross-Origin-Embedder-Policy", "credentialless");
  }

  return response;
}

export const config = {
  matcher: ["/embed/:path*", "/play/:path*"],
};
