"use server";

import { refresh } from "next/cache";
import { API_URL } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";
import { addressSchemeType } from "../scheme/address.scheme";

// POST a new address
export async function addAddress(data: addressSchemeType) {
  try {
    const token = await getUserToken();
    if (!token) return { ok: false, message: "Please sign in first" };

    const res = await fetch(`${API_URL}/addresses`, {
      method: "POST",
      headers: { "content-type": "application/json", token },
      body: JSON.stringify(data),
    });
    const result = await res.json();

    if (!res.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

    refresh(); // reload the page data so the new address shows
    return { ok: true, message: "Address added successfully" };
  } catch {
    return { ok: false, message: "Something went wrong, please try again" };
  }
}
