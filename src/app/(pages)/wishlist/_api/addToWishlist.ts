"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// POST a product id to the wishlist
export async function addToWishlist(productId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/wishlist`, {
      method: "POST",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ productId }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Added to your wishlist" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
