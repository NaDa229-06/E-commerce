import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Pages that need the user to be logged in
const protectedPages = ["/cart", "/wishlist", "/checkout", "/allorders", "/profile"];


export async function proxy(request: NextRequest) {

  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });

  const path = request.nextUrl.pathname;
  const isProtectedPage = protectedPages.some((page) => path.startsWith(page));
  const isAuthPage = path.startsWith("/auth");


  if (!token && isProtectedPage) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }


  if (token && isAuthPage) {
    return NextResponse.redirect(new URL("/", request.url));
  }


  return NextResponse.next();
}

export const config = {
  matcher: ["/cart", "/wishlist", "/checkout", "/allorders", "/profile/:path*", "/auth/:path*"],
};
