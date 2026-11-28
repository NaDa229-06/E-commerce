"use server";

import { API_URL } from "@/lib/api-url";
import { registerSchemeType } from "../scheme/register.scheme";

export async function signUp(data: registerSchemeType) {
    try {
        const payload = await fetch(`${API_URL}/auth/signup`, {
            method: "post",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({
                name: data.name,
                email: data.email,
                password: data.password,
                rePassword: data.rePassword,
                phone: data.phone,
            }),
        });

        const result = await payload.json();

        if (!payload.ok) return { ok: false, message: (result.errors?.msg ?? result.message) as string };

        return { ok: true, message: "Account created successfully" };

    } catch {
        return { ok: false, message: "Something went wrong, please try again" };
    }
}
