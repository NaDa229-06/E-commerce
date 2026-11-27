import { cacheLife } from "next/cache";
import type { Brand } from "@/types/category";
import { API_URL } from "./api";

export async function getBrands(): Promise<Brand[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/brands`);
  if (!response.ok) throw new Error("Failed to fetch brands");

  const result = await response.json();
  return result.data;
}
