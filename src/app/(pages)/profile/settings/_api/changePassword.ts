"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { passwordSchemeType } from "../scheme/settings.scheme";

// PUT current password + new password of the logged user
export async function changePassword(data: passwordSchemeType) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/users/changeMyPassword`, {
      method: "PUT",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify({
        currentPassword: data.currentPassword,
        password: data.password,
        rePassword: data.rePassword,
      }),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Password changed successfully, please sign in again" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
