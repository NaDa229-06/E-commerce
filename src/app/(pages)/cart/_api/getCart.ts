"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { Cart } from "../types";

// GET the logged user's cart (null = no cart yet / empty)
export async function getCart(): Promise<Cart | null> {
  const token = await getUserToken();
  if (!token) return null;

  const res = await fetch(`${API_URL_V2}/cart`, {
    headers: { token },
  });

  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not load your cart");

  return res.json();
}
