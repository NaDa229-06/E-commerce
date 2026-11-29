"use server";

import { API_URL } from "@/lib/api-url";

// PUT the email + new password (works only after the code is verified)
export async function resetPassword(email: string, newPassword: string) {
  try {
    const res = await fetch(`${API_URL}/auth/resetPassword`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, newPassword }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Password reset successfully" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
