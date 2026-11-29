"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { StarIcon } from "@/components/ui/Icons";
import Stars from "@/components/ui/Stars";
import { useReviews } from "../_hooks/useReviews";
import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";

export default function ReviewsTab({ productId }: { productId: string }) {
  const { data: session, status } = useSession();
  const { data: reviews = [], isPending } = useReviews(productId);

  const myId = session?.user.id;
  const myReview = reviews.find((review) => review.user._id === myId);

  // Average and count from the reviews we loaded (so they change right after add / edit / delete)
  const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;

  return (
    <div>
      {/* Summary */}
      <div className="flex flex-col gap-8 border-b border-gray-100 pb-8 md:flex-row md:items-center">
        <div className="text-center md:w-48">
          <p className="text-5xl font-bold text-gray-800">{average.toFixed(1)}</p>
          <div className="mt-2 flex justify-center">
            <Stars rating={average} />
          </div>
          <p className="mt-1 text-sm text-gray-500">Based on {reviews.length} reviews</p>
        </div>

        {/* How many reviews gave 5 stars, 4 stars, ... */}
        <div className="flex-1 space-y-3">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((review) => review.rating === star).length;
            const percent = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-12">{star} star</span>
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div className="h-2 rounded-full bg-amber-400" style={{ width: `${percent}%` }} />
                </div>
                <span className="w-10 text-end">{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Write a review: only logged in users, and only one review per product */}
      <div className="py-6">
        {status === "unauthenticated" && (
          <p className="rounded-xl bg-gray-50 p-5 text-center text-gray-600">
            <Link href="/auth/login" className="font-semibold text-green-600 hover:underline">Sign in</Link> to write a review
          </p>
        )}
        {status === "authenticated" && !isPending && !myReview && <ReviewForm productId={productId} />}
      </div>

      {/* All reviews */}
      {isPending ? (
        <p className="py-6 text-center text-gray-500">Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <div className="py-10 text-center text-gray-500">
          <StarIcon className="mx-auto size-10 text-gray-300" />
          <p className="mt-2">No reviews yet. Be the first to review this product!</p>
        </div>
      ) : (
        <div>
          {reviews.map((review) => (
            <ReviewCard key={review._id} review={review} productId={productId} isMine={review.user._id === myId} />
          ))}
        </div>
      )}
    </div>
  );
}
