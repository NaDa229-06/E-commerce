import { cacheLife } from "next/cache";
import { API_URL } from "@/lib/api-url";
import type { Product } from "../types";

type ProductFilters = {
  category?: string;
  subcategory?: string;
  brand?: string;
};

// Get all products, or filter them by category / subcategory / brand
// Example: getProducts({ brand: "123" })
export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  // URLSearchParams builds the "?key=value&key=value" part of the URL for us
  const params = new URLSearchParams();
  if (filters.category) params.append("category[in]", filters.category);
  if (filters.subcategory) params.append("subcategory[in]", filters.subcategory);
  if (filters.brand) params.append("brand", filters.brand);

  // Route sends max 50 products per page, so we keep asking for the next page until we have them all
  params.append("limit", "50");
  const allProducts: Product[] = [];
  let page = 1;
  let numberOfPages = 1;

  while (page <= numberOfPages) {
    const response = await fetch(`${API_URL}/products?${params}&page=${page}`);
    if (!response.ok) throw new Error("Failed to fetch products");

    const result = await response.json();
    allProducts.push(...result.data);
    numberOfPages = result.metadata.numberOfPages;
    page++;
  }

  return allProducts;
}
