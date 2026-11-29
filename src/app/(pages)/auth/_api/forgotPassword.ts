"use server";

import { API_URL } from "@/lib/api-url";

// POST the email → Route sends a 6-digit code to it
export async function forgotPassword(email: string) {
  try {
    const res = await fetch(`${API_URL}/auth/forgotPasswords`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Reset code sent to your email" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
