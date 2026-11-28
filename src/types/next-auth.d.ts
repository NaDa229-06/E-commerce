import { DefaultSession } from "next-auth";
import "next-auth/jwt";

// Tell TypeScript about the extra fields we added to the user, the session and the token
declare module "next-auth" {
  // What "authorize" returns
  interface User {
    id: string;
    name: string;
    email: string;
    token: string;
  }

  // What useSession / getServerSession give us (for now we only use the name)
  interface Session {
    user: {
      name: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  // What is saved inside the JWT (the "jwt" callback)
  interface JWT {
    id: string;
    token: string;
  }
}
