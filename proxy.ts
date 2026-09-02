import { NextResponse } from "next/server";

export function proxy(req) {
  const url = req.nextUrl.clone();
  const path = url.pathname;

  const loggedIn = req.cookies.get("session")?.value;

  // TEMPORARY DEV BYPASS
  if (
    path.startsWith("/applications/personal") ||
    path.startsWith("/applications/business")
  ) {
    return NextResponse.next();
  }

  const protectedRoutes = [
    "/applications",
    "/business-market/contact",
    "/investors/contact",
    "/businesses/contact",
    "/agents/contact",
    "/public-pages/property/contact",
    "/aftercare/contact",
  ];

  const isProtected = protectedRoutes.some((route) =>
    path.startsWith(route)
  );

  if (isProtected && !loggedIn) {
    url.pathname = "/login";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/applications/:path*",
    "/business-market/:path*",
    "/investors/:path*",
    "/businesses/:path*",
    "/agents/:path*",
    "/public-pages/property/:path*",
    "/aftercare/:path*",
  ],
};
