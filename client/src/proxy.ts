import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const pathname = request.nextUrl.pathname;

  if (token && (pathname === "/signin" || pathname === "/signup")) {
    return new NextResponse(null, {
      status: 307,
      headers: { Location: "/dashboard" },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/signin", "/signup"],
};
