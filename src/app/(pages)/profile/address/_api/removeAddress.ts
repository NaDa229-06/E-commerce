"use server";

import { refresh } from "next/cache";
import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

// DELETE an address by id
export async function removeAddress(id: string) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/addresses/${id}`, {
      method: "DELETE",
      headers: { token },
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    refresh(); // reload the page data so the address disappears
    return { ok: true, message: "Address removed successfully" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
