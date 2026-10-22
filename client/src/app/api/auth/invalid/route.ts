import { NextResponse } from "next/server";

export async function GET() {
  // Relative Location so the browser stays on the client's origin (request.url
  // carries the container's internal host/port behind Docker).
  const response = new NextResponse(null, {
    status: 307,
    headers: { Location: "/signin" },
  });

  response.cookies.delete("token");

  return response;
}
