import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

type VerifyTokenResult = {
  message: string;
  decoded: { id: string; name: string; role: string; iat: number; exp: number };
};

// GET → checks the token and returns what is inside it (id, name, role)
export async function verifyToken(): Promise<VerifyTokenResult | null> {
  const token = await getUserToken();
  if (!token) return null;

  const res = await fetch(`${API_URL}/auth/verifyToken`, {
    headers: { token },
  });
  const result = await res.json();


  if (!res.ok) return null;
  return result;
}
