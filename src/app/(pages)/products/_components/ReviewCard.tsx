"use client";

import { useState } from "react";
import { PencilIcon, TrashIcon } from "@/components/ui/Icons";
import Stars from "@/components/ui/Stars";
import { useDeleteReview } from "../_hooks/useReviews";
import type { Review } from "../types";
import ReviewForm from "./ReviewForm";

type Props = {
  review: Review;
  productId: string;
  isMine: boolean; 
};

export default function ReviewCard({ review, productId, isMine }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const deleteReview = useDeleteReview(productId);

  function handleDelete() {
    if (confirm("Are you sure you want to delete your review?")) deleteReview.mutate(review._id);
  }

  if (isEditing) {
    return (
      <ReviewForm
        productId={productId}
        oldReview={{ reviewId: review._id, review: review.review, rating: review.rating }}
        onDone={() => setIsEditing(false)}
      />
    );
  }

  return (
    <div className="flex gap-4 border-b border-gray-100 py-5 last:border-0">
      {/* First letter of the name */}
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green-100 font-semibold uppercase text-green-700">
        {review.user.name[0]}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-semibold text-gray-800">
            {review.user.name} {isMine && <span className="ms-1 rounded bg-green-50 px-2 py-0.5 text-xs text-green-600">You</span>}
          </p>
          <span className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="mt-1">
          <Stars rating={review.rating} />
        </div>
        <p className="mt-2 wrap-break-word text-gray-600">{review.review}</p>

        {isMine && (
          <div className="mt-3 flex gap-4 text-sm">
            <button type="button" onClick={() => setIsEditing(true)} className="flex items-center gap-1 text-gray-500 hover:text-green-600">
              <PencilIcon className="size-4" /> Edit
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteReview.isPending}
              className="flex items-center gap-1 text-gray-500 hover:text-red-500 disabled:opacity-50"
            >
              <TrashIcon className="size-4" /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
