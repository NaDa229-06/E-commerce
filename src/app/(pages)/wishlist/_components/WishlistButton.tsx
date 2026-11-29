"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { HeartIcon } from "@/components/ui/Icons";
import { useToggleWishlist, useWishlist } from "../_hooks/useWishlist";

type Props = {
  productId: string;
  full?: boolean;
};

// The heart button. Red = the product is in the wishlist. Click = add / remove.
export default function WishlistButton({ productId, full = false }: Props) {
  const router = useRouter();
  const { status } = useSession();
  const { data: wishlist } = useWishlist();
  const { mutate, isPending } = useToggleWishlist();

  const isInWishlist = !!wishlist?.some((product) => product._id === productId);

  function handleClick() {
    if (status !== "authenticated") {
      toast.info("Please sign in to use your wishlist");
      router.push("/auth/login");
      return;
    }
    mutate({ productId, isInWishlist });
  }

  if (full) {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className={`flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 disabled:opacity-60 ${
          isInWishlist ? "border-red-200 bg-red-50 text-red-600" : "border-gray-200 text-gray-700 hover:border-green-600 hover:text-green-600"
        }`}
      >
        <HeartIcon className={`size-4 ${isInWishlist ? "fill-current" : ""}`} />
        {isInWishlist ? "In Wishlist" : "Add to Wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
      onClick={handleClick}
      disabled={isPending}
      className={`grid size-8 place-items-center rounded-full bg-white shadow disabled:opacity-60 ${
        isInWishlist ? "text-red-500" : "text-gray-600 hover:text-green-600"
      }`}
    >
      <HeartIcon className={`size-4 ${isInWishlist ? "fill-current" : ""}`} />
    </button>
  );
}
