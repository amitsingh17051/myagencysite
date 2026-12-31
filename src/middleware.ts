import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Redirect only public page reads. Keep API, admin and print traffic untouched.
  if (request.headers.get("host")?.toLowerCase().split(":")[0] === "www.metrotechseva.com"
    && ["GET", "HEAD"].includes(request.method)
    && !/^\/(api|admin|print|_next)(\/|$)/.test(pathname)) {
    const target = new URL("https://metrotechseva.com");
    target.pathname = pathname;
    target.search = request.nextUrl.search;
    return NextResponse.redirect(target, 308);
  }
  const response = NextResponse.next();

  // Security headers applied across all responses
  response.headers.set("X-Content-Type-Options", "nosniff");
  // Only the public template previews may appear in our own gallery.
  const hospital = /^\/templates\/clearmed(?:\/(?:departments|doctors|portal|resources|services))?$/.test(pathname);
  const academy = /^\/templates\/eduquest(?:\/(?:about|courses|events|instructors|blog|contact))?$/.test(pathname);
  const store = /^\/templates\/wellora(?:\/(?:about|contact|help|shop|orders|favourites|privacy|terms|returns|delivery))?$/.test(pathname);
  const preview = store || academy || hospital || pathname === "/templates/havenly" || pathname === "/templates/pharmacy";
  response.headers.set("X-Frame-Options", preview ? "SAMEORIGIN" : "DENY");
  if (store || academy || hospital || pathname === "/templates/havenly") {
    response.headers.set("Content-Security-Policy", "frame-ancestors 'self'");
  }
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("X-DNS-Prefetch-Control", "on");

  if (process.env.NODE_ENV === "production") {
    response.headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }

  // Prevent search engines from indexing admin, API or demo routes
  if (/^\/(admin|api|templates)(\/|$)/.test(pathname)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  // Lightweight cookie-presence gate for /admin dashboard routes (full DB verification runs server-side)
  if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
    const hasSession = request.cookies.has("ns_session");
    if (!hasSession) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
