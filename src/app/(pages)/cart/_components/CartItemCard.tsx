"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/ui/Icons";
import { useRemoveFromCart, useUpdateCartQuantity } from "../_hooks/useCart";
import { CartItem } from "../types";

export default function CartItemCard({ item }: { item: CartItem }) {
  const { product } = item;
  const { mutate: updateQuantity, isPending: isUpdating } = useUpdateCartQuantity();
  const { mutate: remove, isPending: isRemoving } = useRemoveFromCart();

  const inStock = product.quantity > 0;
  const isBusy = isUpdating || isRemoving;


  function decrease() {
    if (item.count - 1 === 0) remove(product._id);
    else updateQuantity({ productId: product._id, count: item.count - 1 });
  }

  return (
    <div className="flex flex-col gap-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:flex-row">
      {/* Image + stock badge */}
      <div className="relative shrink-0 self-start">
        <Link href={`/products/${product._id}`} className="grid size-36 place-items-center rounded-xl border border-gray-100 bg-gray-50">
          <Image src={product.imageCover} alt={product.title} width={120} height={120} className="size-28 object-contain" />
        </Link>
        <span
          className={`absolute -bottom-3 -right-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-white ${
            inStock ? "bg-green-600" : "bg-red-500"
          }`}
        >
          {inStock && <CheckIcon className="size-3" />} {inStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={`/products/${product._id}`} className="line-clamp-1 text-xl font-semibold text-gray-800 hover:text-green-600">
          {product.title}
        </Link>
        <div className="mt-2 flex items-center gap-3 text-sm text-gray-500">
          <span className="rounded-full bg-green-50 px-3 py-1 text-green-700">{product.category.name}</span>
          · SKU: {product._id.slice(-6).toUpperCase()}
        </div>
        <p className="mt-3 text-xl font-bold text-green-600">
          {item.price.toLocaleString()} EGP <span className="text-sm font-normal text-gray-500">per unit</span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          {/* Quantity */}
          <div className="flex items-center gap-2 rounded-xl border border-gray-200 p-1">
            <button
              type="button"
              aria-label="Decrease"
              onClick={decrease}
              disabled={isBusy}
              className="grid size-10 place-items-center rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-40"
            >
              <MinusIcon className="size-4" />
            </button>
            <span className="w-8 text-center text-lg font-semibold">{item.count}</span>
            <button
              type="button"
              aria-label="Increase"
              onClick={() => updateQuantity({ productId: product._id, count: item.count + 1 })}
              disabled={isBusy || item.count >= product.quantity}
              className="grid size-10 place-items-center rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-40"
            >
              <PlusIcon className="size-4" />
            </button>
          </div>

          <div className="flex items-end gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-2xl font-bold text-gray-800">
                {(item.price * item.count).toLocaleString()} <span className="text-base font-normal text-gray-500">EGP</span>
              </p>
            </div>
            <button
              type="button"
              aria-label="Remove from cart"
              onClick={() => remove(product._id)}
              disabled={isBusy}
              className="grid size-12 place-items-center rounded-xl border border-red-100 bg-red-50 text-red-500 hover:bg-red-100 disabled:opacity-50"
            >
              <TrashIcon className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
