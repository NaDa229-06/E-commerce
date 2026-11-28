import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api-url";
import type { Product } from "../types";

export async function getSingleProduct(prodId: string): Promise<Product> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/products/${prodId}`);
  if (!response.ok) throw new Error("Failed to fetch product: " + response.statusText);

  const result = await response.json();
  return result.data;
}
