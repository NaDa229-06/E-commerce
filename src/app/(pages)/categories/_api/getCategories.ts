import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api-url";
import type { Category } from "../types";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) throw new Error("Failed to fetch categories");

  const result = await response.json();
  return result.data;
}
