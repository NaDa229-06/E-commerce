import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api-url";
import type { Subcategory } from "../types";

export async function getSubCategoriesOnCategory(categoryId: string): Promise<Subcategory[]> {
  "use cache";
  cacheLife("hours");

  // Note: the API link /categories/{id}/subcategories returns the subcategories of ALL categories,
  // so we use /subcategories?category={id} which returns only this category's subcategories
  const response = await fetch(`${API_URL}/subcategories?category=${categoryId}`);
  if (!response.ok) throw new Error("Failed to fetch subcategories");

  const result = await response.json();
  return result.data;
}
