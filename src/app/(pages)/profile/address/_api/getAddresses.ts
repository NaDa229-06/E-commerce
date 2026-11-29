import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { Address } from "../types";

// GET all addresses of the logged user
export async function getAddresses(): Promise<Address[]> {
  const token = await getUserToken();
  if (!token) return [];

  const res = await fetch(`${API_URL}/addresses`, {
    headers: { token },
  });
  if (!res.ok) return [];

  const result = await res.json();
  return result.data;
}
