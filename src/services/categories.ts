import { cacheLife } from "next/cache";
import type { Category } from "@/types/category";
import { API_URL } from "./api";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) throw new Error("Failed to fetch categories");

  const result = await response.json();
  return result.data;
}
