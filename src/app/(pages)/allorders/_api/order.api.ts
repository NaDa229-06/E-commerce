import { API_URL } from "@/lib/api-url";
import { Order } from "../types";

// GET all orders of  user
export async function getUserOrders(userId: string): Promise<Order[]> {
  const data = await fetch(`${API_URL}/orders/user/${userId}`);

  if (!data.ok) throw new Error("Could not load your orders");

  return data.json();
}
