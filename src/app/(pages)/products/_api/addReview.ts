"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// POST a new review on a product
export async function addReview(productId: string, review: string, rating: number) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/products/${productId}/reviews`, {
      method: "POST",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({ review, rating }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Thank you for your review!" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
