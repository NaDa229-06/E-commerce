"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// DELETE one product from the cart
export async function removeFromCart(productId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL_V2}/cart/${productId}`, {
      method: "DELETE",
      headers: { token },
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Removed from your cart" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
