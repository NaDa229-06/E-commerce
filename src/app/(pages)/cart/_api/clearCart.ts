"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// DELETE the whole cart
export async function clearCart() {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL_V2}/cart`, {
      method: "DELETE",
      headers: { token },
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Your cart is now empty" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
