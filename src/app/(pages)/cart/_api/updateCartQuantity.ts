"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// PUT the new count of a product in the cart
export async function updateCartQuantity(productId: string, count: number) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL_V2}/cart/${productId}`, {
      method: "PUT",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ count }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Quantity updated" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
