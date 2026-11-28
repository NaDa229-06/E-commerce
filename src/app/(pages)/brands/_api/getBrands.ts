import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api-url";
import type { Brand } from "../types";

export async function getBrands(): Promise<Brand[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(`${API_URL}/brands`);
  if (!response.ok) throw new Error("Failed to fetch brands");

  const result = await response.json();
  return result.data;
}
