import { cacheLife } from "next/cache";
import type { Product } from "@/types/product";
import { API_URL } from "./api";

// Get all products, or only the products of one category (if categoryId is sent)
export async function getProducts(categoryId?: string): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  let url = `${API_URL}/products`;
  if (categoryId) url += `?category[in]=${categoryId}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch products");

  const result = await response.json();
  return result.data;
}

export async function getSingleProduct(prodId: string): Promise<Product> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/products/${prodId}`);
  if (!response.ok) throw new Error("Failed to fetch product: " + response.statusText);

  const result = await response.json();
  return result.data;
}
