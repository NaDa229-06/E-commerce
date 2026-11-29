import { jwtDecode } from "jwt-decode";
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { API_URL } from "@/lib/api-url";

export const authOptions: NextAuthOptions = {
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },

      // Runs when we call signIn("credentials", ...) in the Login form
      authorize: async (credentials) => {
        const res = await fetch(`${API_URL}/auth/signin`, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
        });

        const payload = await res.json();

        // Wrong email or password → this message goes back to the Login form
        if (!res.ok) throw new Error(payload.message);

        // The user id is inside the token, so we decode it
        const userToken = jwtDecode<{ id: string }>(payload.token);

        // What we return here goes to the "jwt" callback as "user"
        return {
          id: userToken.id,
          name: payload.user.name,
          email: payload.user.email,
          token: payload.token,
        };
      },
    }),
  ],

  callbacks: {
    // Runs after login: save the user id and the token inside the (encrypted) JWT cookie
    jwt: ({ token, user, trigger, session }) => {
      if (user) {
        token.id = user.id;
        token.token = user.token;
      }
      // Runs when we call update({ name, email }) after editing the profile in Settings
      if (trigger === "update") {
        if (session?.name) token.name = session.name;
        if (session?.email) token.email = session.email;
      }
      return token;
    },

    // What the website can read with useSession / getServerSession: the name and the user id
    session: ({ session, token }) => {
      if (token) {
        session.user.name = token.name as string;
        session.user.id = token.id; // we need it to know which reviews are mine
      }
      return session;
    },
  },

  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },
};
