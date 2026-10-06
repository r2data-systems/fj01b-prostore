// middleware.ts

import { NextRequest, NextResponse } from "next/server";

export default function middleware(request: NextRequest) {
  if (!request.cookies.get("sessionCartID")) {
    const sessionCartID = crypto.randomUUID();

    const response = NextResponse.next({
      request: {
        headers: new Headers(request.headers),
      },
    });

    response.cookies.set("sessionCartID", sessionCartID);

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};