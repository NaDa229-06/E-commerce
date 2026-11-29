"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { CartIcon, PlusIcon } from "@/components/ui/Icons";
import { useAddToCart } from "../_hooks/useCart";

type Props = {
  productId: string;
  quantity?: number; 
  variant?: "icon" | "button" | "big";
};

// Add to Cart button used on: ProductCard (icon), Wishlist (button), product page (big)
export default function AddToCartButton({ productId, quantity = 1, variant = "icon" }: Props) {
  const router = useRouter();
  const { status } = useSession();
  const { mutate, isPending } = useAddToCart();

  function handleClick() {
    if (status !== "authenticated") {
      toast.info("Please sign in to add products to your cart");
      router.push("/auth/login");
      return;
    }
    mutate({ productId, quantity });
  }

  if (variant === "icon") {
    return (
      <button
        type="button"
        aria-label="Add to cart"
        onClick={handleClick}
        disabled={isPending}
        className="grid size-10 place-items-center rounded-full bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"
      >
        {isPending ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <PlusIcon />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`flex items-center justify-center gap-2 bg-green-600 font-semibold text-white hover:bg-green-700 disabled:opacity-60 ${
        variant === "big" ? "rounded-lg py-3 shadow-md" : "rounded-xl px-5 py-3"
      }`}
    >
      <CartIcon className="size-5" /> {isPending ? "Adding..." : "Add to Cart"}
    </button>
  );
}
