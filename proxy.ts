import { NextResponse, NextRequest } from "next/server";

// ✅ Explicitly type req as NextRequest
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const path = url.pathname;

  // Example: forward to API server
  if (path.startsWith("/api")) {
    url.hostname = "api.funder3.com"; // replace with your backend host
    return NextResponse.rewrite(url);
  }

  // Default: continue request
  return NextResponse.next();
}
