"use server";

import { API_URL } from "@/lib/api-url";
import type { Review } from "../types";

// GET all reviews of one product (no login needed).
// Route sends max 50 reviews per page, so we keep asking for the next page until we have them all.
export async function getReviews(productId: string): Promise<Review[]> {
  const allReviews: Review[] = [];
  let page = 1;
  let numberOfPages = 1;

  while (page <= numberOfPages) {
    const res = await fetch(`${API_URL}/products/${productId}/reviews?limit=50&page=${page}`);
    if (!res.ok) throw new Error("Could not load the reviews");

    const result = await res.json();
    allReviews.push(...result.data);
    numberOfPages = result.metadata.numberOfPages;
    page++;
  }

  return allReviews;
}
