"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// DELETE my review (only the owner can do it)
export async function deleteReview(reviewId: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/reviews/${reviewId}`, {
      method: "DELETE",
      headers: { token },
    });

    // Route may answer with an empty body on success, so we read the JSON only when it fails
    if (!res.ok) {
      const result = await res.json();
      return { ok: false, message: (result.errors?.msg ?? result.message) as string };
    }

    return { ok: true, message: "Review deleted" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
