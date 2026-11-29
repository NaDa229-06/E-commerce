"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addReview } from "../_api/addReview";
import { deleteReview } from "../_api/deleteReview";
import { getReviews } from "../_api/getReviews";
import { updateReview } from "../_api/updateReview";

// The reviews of one product
export function useReviews(productId: string) {
  return useQuery({
    queryKey: ["reviews", productId],
    queryFn: () => getReviews(productId),
  });
}

// Add / edit / delete a review, then reload the reviews of this product
function useReviewMutation<T>(productId: string, apiCall: (value: T) => Promise<{ ok: boolean; message: string }>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value: T) => {
      const result = await apiCall(value);
      if (!result.ok) throw new Error(result.message);
      return result.message;
    },
    onSuccess: (message) => {
      toast.success(message);
      queryClient.invalidateQueries({ queryKey: ["reviews", productId] });
    },
    onError: (error) => toast.error(error.message),
  });
}

type ReviewData = { review: string; rating: number };

export function useAddReview(productId: string) {
  return useReviewMutation(productId, (data: ReviewData) => addReview(productId, data.review, data.rating));
}

export function useUpdateReview(productId: string) {
  return useReviewMutation(productId, (data: ReviewData & { reviewId: string }) =>
    updateReview(data.reviewId, data.review, data.rating),
  );
}

export function useDeleteReview(productId: string) {
  return useReviewMutation(productId, (reviewId: string) => deleteReview(reviewId));
}
