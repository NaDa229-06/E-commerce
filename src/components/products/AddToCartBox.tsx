"use client";

import { useState } from "react";
import { BoltIcon, CartIcon, HeartIcon, MinusIcon, PlusIcon, ShareIcon } from "@/components/ui/Icons";

type Props = {
  price: number;
  stock: number;
};

export default function AddToCartBox({ price, stock }: Props) {
  const [quantity, setQuantity] = useState(1);

  function increase() {
    if (quantity < stock) setQuantity(quantity + 1);
  }

  function decrease() {
    if (quantity > 1) setQuantity(quantity - 1);
  }

  return (
    <div className="space-y-4">
      {/* Quantity */}
      <div>
        <p className="mb-2 text-sm text-gray-700">Quantity</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center rounded-lg border border-gray-200">
            <button type="button" onClick={decrease} aria-label="Decrease" className="p-3 text-gray-600 hover:text-green-600">
              <MinusIcon className="size-4" />
            </button>
            <span className="w-10 text-center">{quantity}</span>
            <button type="button" onClick={increase} aria-label="Increase" className="p-3 text-gray-600 hover:text-green-600">
              <PlusIcon className="size-4" />
            </button>
          </div>
          <span className="text-sm text-gray-500">{stock} available</span>
        </div>
      </div>

      {/* Total price */}
      <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
        <span className="text-gray-600">Total Price:</span>
        <span className="text-2xl font-bold text-green-600">{(price * quantity).toFixed(2)} EGP</span>
      </div>

      {/* Buttons */}
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="flex items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-semibold text-white shadow-md hover:bg-green-700">
          <CartIcon className="size-5" /> Add to Cart
        </button>
        <button type="button" className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 py-3 font-semibold text-white hover:bg-gray-800">
          <BoltIcon className="size-5" /> Buy Now
        </button>
      </div>
      <div className="flex gap-3">
        <button type="button" className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 py-3 text-gray-700 hover:border-green-600 hover:text-green-600">
          <HeartIcon className="size-4" /> Add to Wishlist
        </button>
        <button type="button" aria-label="Share" className="rounded-lg border border-gray-200 px-4 text-gray-700 hover:text-green-600">
          <ShareIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
