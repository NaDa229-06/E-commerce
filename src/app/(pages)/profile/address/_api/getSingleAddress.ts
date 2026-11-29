"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { Address } from "../types";

// GET one address by id (we use it to fill the "Edit Address" form)
export async function getSingleAddress(id: string): Promise<Address | null> {
  const token = await getUserToken();
  if (!token) return null;

  const res = await fetch(`${API_URL}/addresses/${id}`, {
    headers: { token },
  });
  if (!res.ok) return null;

  const result = await res.json();
  return result.data;
}
