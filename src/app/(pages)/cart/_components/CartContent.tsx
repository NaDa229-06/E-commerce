"use client";

import Link from "next/link";
import Loading from "@/app/loading";
import { ArrowLeftIcon, CartIcon, TrashIcon } from "@/components/ui/Icons";
import { useCart, useClearCart } from "../_hooks/useCart";
import CartItemCard from "./CartItemCard";
import OrderSummary from "./OrderSummary";

export default function CartContent() {
  const { data: cart, isPending, isError } = useCart();
  const { mutate: clearAll, isPending: isClearing } = useClearCart();

  const items = cart?.data.products ?? [];
  const count = cart?.numOfCartItems ?? 0;

  function handleClearAll() {
    if (confirm("Are you sure you want to remove all items from your cart?")) clearAll(undefined);
  }

  return (
    <section className="container py-8">
      <p className="text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link> / <span className="text-gray-800">Shopping Cart</span>
      </p>
      <div className="mt-4 flex items-center gap-4">
        <span className="grid size-14 place-items-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/20">
          <CartIcon className="size-6" />
        </span>
        <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>
      </div>
      <p className="mt-3 text-lg text-gray-600">
        You have <b className="text-green-600">{count} {count === 1 ? "item" : "items"}</b> in your cart
      </p>

      {isPending ? (
        <Loading text="Loading your cart..." />
      ) : isError ? (
        <p className="py-20 text-center text-red-500">Could not load your cart, please try again.</p>
      ) : items.length === 0 ? (
        // Empty cart
        <div className="flex flex-col items-center py-16 text-center">
          <span className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
            <CartIcon className="size-10" />
          </span>
          <h2 className="mt-6 text-xl font-bold text-gray-800">Your cart is empty</h2>
          <p className="mt-2 text-gray-600">Looks like you haven&apos;t added anything to your cart yet.</p>
          <Link href="/products" className="mt-8 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_380px]">
          <div>
            <div className="space-y-5">
              {items.map((item) => (
                <CartItemCard key={item._id} item={item} />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-8">
              <Link href="/products" className="flex items-center gap-2 text-green-600 hover:underline">
                <ArrowLeftIcon className="size-4" /> Continue Shopping
              </Link>
              <button
                type="button"
                onClick={handleClearAll}
                disabled={isClearing}
                className="flex items-center gap-2 text-gray-500 hover:text-red-500 disabled:opacity-50"
              >
                <TrashIcon className="size-4" /> {isClearing ? "Clearing..." : "Clear all items"}
              </button>
            </div>
          </div>

          <OrderSummary cart={cart!} />
        </div>
      )}
    </section>
  );
}
