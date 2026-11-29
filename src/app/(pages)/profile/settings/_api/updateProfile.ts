"use server";

import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { profileSchemeType } from "../scheme/settings.scheme";

export async function updateProfile(data: profileSchemeType) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    // Send only the fields the user filled (empty email or phone = don't change it)
    const body: Partial<profileSchemeType> = { name: data.name };
    if (data.email) body.email = data.email;
    if (data.phone) body.phone = data.phone;

    const res = await fetch(`${API_URL}/users/updateMe/`, {
      method: "PUT",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify(body),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    return { ok: true, message: "Profile updated successfully" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
