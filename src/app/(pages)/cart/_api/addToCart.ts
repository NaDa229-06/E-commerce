"use server";

import { API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// POST a product to the cart 
export async function addToCart(productId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first", count: 0 };

    const res = await fetch(`${API_URL_V2}/cart`, {
      method: "POST",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ productId }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string, count: 0 };

   
    const item = result.data.products.find((p: { product: string; count: number }) => p.product === productId);
    return { ok: true, message: "Added to your cart", count: (item?.count ?? 1) as number };
  } catch {
    return { ok: false, message: "Something went wrong, please try again", count: 0 };
  }
}
