"use client";

import { useState } from "react";
import { StarIcon } from "@/components/ui/Icons";
import { useAddReview, useUpdateReview } from "../_hooks/useReviews";

type Props = {
  productId: string;
  
  oldReview?: { reviewId: string; review: string; rating: number };
  onDone?: () => void;
};

export default function ReviewForm({ productId, oldReview, onDone }: Props) {
  const [rating, setRating] = useState(oldReview?.rating ?? 0);
  const [text, setText] = useState(oldReview?.review ?? "");
  const addReview = useAddReview(productId);
  const updateReview = useUpdateReview(productId);
  const isSaving = addReview.isPending || updateReview.isPending;

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const data = { review: text.trim(), rating };
    const options = {
      onSuccess: () => {
        setRating(0);
        setText("");
        onDone?.();
      },
    };

    if (oldReview) updateReview.mutate({ ...data, reviewId: oldReview.reviewId }, options);
    else addReview.mutate(data, options);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-gray-200 bg-gray-50 p-5">
      {!oldReview && <h4 className="mb-3 font-semibold text-gray-800">Write a Review</h4>}

      {/* Click a star to choose the rating */}
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} type="button" aria-label={`${star} stars`} onClick={() => setRating(star)}>
            <StarIcon className={`size-6 ${star <= rating ? "text-amber-400" : "text-gray-300"}`} />
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={3}
        placeholder="Share your thoughts about this product..."
        className="mt-3 w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-500"
      />

      <div className="mt-3 flex gap-3">
        <button
          type="submit"
          disabled={isSaving || rating === 0 || text.trim() === ""}
          className="rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
        >
          {isSaving ? "Saving..." : oldReview ? "Save Changes" : "Submit Review"}
        </button>
        {oldReview && (
          <button type="button" onClick={onDone} className="rounded-lg bg-gray-200 px-6 py-2.5 text-gray-700 hover:bg-gray-300">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
