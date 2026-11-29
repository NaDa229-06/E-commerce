"use server";

import { API_URL } from "@/lib/api-url";

// POST the code from the email → checks if it is correct
export async function verifyResetCode(resetCode: string) {
  try {
    const res = await fetch(`${API_URL}/auth/verifyResetCode`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ resetCode }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Code verified" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
