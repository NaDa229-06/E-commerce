"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// PUT a promo code name 
export async function applyCoupon(couponName: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL_V2}/cart/applyCoupon`, {
      method: "PUT",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ couponName }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Promo code applied" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
