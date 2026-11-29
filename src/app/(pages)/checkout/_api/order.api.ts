"use server";

import { API_URL, API_URL_V2 } from "@/lib/api-url";
import { getUserToken } from "@/next-auth/getUserToken";

export type shippingAddressType = {
  details: string;
  phone: string;
  city: string;
};

// Cash on delivery (version 2): makes the order from the cart
export async function cashPayment(cartId: string, shippingAddress: shippingAddressType) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${API_URL_V2}/orders/${cartId}`, {
    method: "POST",
    headers: { "content-type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
  });

  if (!data.ok) throw new Error("Could not place your order, please try again");

  return data.json();
}

// Pay with a card
export async function onlinePayment(cartId: string, shippingAddress: shippingAddressType) {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  const data = await fetch(`${API_URL}/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`, {
    method: "POST",
    headers: { "content-type": "application/json", token },
    body: JSON.stringify({ shippingAddress }),
  });

  if (!data.ok) throw new Error("Could not start the payment, please try again");

  return data.json();
}
