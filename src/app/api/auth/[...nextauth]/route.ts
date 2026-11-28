import NextAuth from "next-auth";
import { authOptions } from "@/next-auth/nextauth";

// next-auth handles all the /api/auth/... links (signin, signout, session, ...)
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
