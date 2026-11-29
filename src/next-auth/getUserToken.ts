import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

// Reads the Route API token that we saved inside the next-auth cookie (in the "jwt" callback).
// Use it on the server only, to send the token in the request headers.
export async function getUserToken() {
  const cookieStore = await cookies();

  // The cookie name is different on localhost (http) and on the real website (https)
  const sessionToken =
    cookieStore.get("next-auth.session-token")?.value ??
    cookieStore.get("__Secure-next-auth.session-token")?.value;

  if (!sessionToken) return null;

  const token = await decode({ token: sessionToken, secret: process.env.NEXTAUTH_SECRET! });
  return token?.token ?? null;
}
