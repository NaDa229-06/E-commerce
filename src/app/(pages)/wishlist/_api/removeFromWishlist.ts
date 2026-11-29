"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// DELETE a product from the wishlist
export async function removeFromWishlist(productId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/wishlist/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Removed from your wishlist" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
