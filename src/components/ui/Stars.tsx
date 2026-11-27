import { StarIcon } from "./Icons";

// Shows 5 stars, colored by the rating (example: rating 4.1 → 4 yellow stars)
export default function Stars({ rating, className = "size-4" }: { rating: number; className?: string }) {
  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} className={`${className} ${star <= Math.round(rating) ? "text-amber-400" : "text-gray-300"}`} />
      ))}
    </div>
  );
}
