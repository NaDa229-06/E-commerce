"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import type { Product } from "@/app/(pages)/products/types";

// GET the products in the logged user's wishlist
export async function getWishlist(): Promise<Product[]> {
  const token = await getUserToken();
  if (!token) return [];

  const res = await fetch(`${API_URL}/wishlist`, {
    headers: { token },
  });
  if (!res.ok) throw new Error("Could not load your wishlist");

  const result = await res.json();
  return result.data;
}
