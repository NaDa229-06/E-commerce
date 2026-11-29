"use client";

import Link from "next/link";
import { useState } from "react";
import { LockIcon, ShieldIcon, TagIcon, TruckIcon } from "@/components/ui/Icons";
import { useApplyCoupon } from "../_hooks/useCart";
import { Cart } from "../types";

const FREE_SHIPPING_LIMIT = 500; // "Free Shipping on Orders 500 EGP" (top bar)
const SHIPPING_PRICE = 50;

export default function OrderSummary({ cart }: { cart: Cart }) {
  const [showCoupon, setShowCoupon] = useState(false);
  const [couponName, setCouponName] = useState("");
  const { mutate: apply, isPending: isApplying } = useApplyCoupon();

  const subtotal = cart.data.totalCartPrice;
  const afterDiscount = cart.data.totalPriceAfterDiscount;
  const discount = afterDiscount ? subtotal - afterDiscount : 0;
  const isFreeShipping = subtotal >= FREE_SHIPPING_LIMIT;
  const shipping = isFreeShipping ? 0 : SHIPPING_PRICE;
  const total = subtotal - discount + shipping;
  const count = cart.numOfCartItems;

  return (
    <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-32">
      <div className="bg-linear-to-r from-green-600 to-green-700 px-8 py-6 text-white">
        <h2 className="flex items-center gap-3 text-xl font-bold">
          <LockIcon className="size-5" /> Order Summary
        </h2>
        <p className="mt-1 text-white/90">{count} {count === 1 ? "item" : "items"} in your cart</p>
      </div>

      <div className="space-y-5 p-8">
        {/* Free shipping message */}
        <div className="flex items-center gap-4 rounded-xl bg-green-50 p-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green-100 text-green-600">
            <TruckIcon className="size-5" />
          </span>
          {isFreeShipping ? (
            <div>
              <p className="text-lg font-bold text-green-700">Free Shipping!</p>
              <p className="text-green-700">You qualify for free delivery</p>
            </div>
          ) : (
            <div>
              <p className="font-bold text-gray-800">Almost there!</p>
              <p className="text-gray-600">Add {(FREE_SHIPPING_LIMIT - subtotal).toLocaleString()} EGP more for free delivery</p>
            </div>
          )}
        </div>

        <div className="space-y-3 border-b border-gray-100 pb-5 text-lg">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal</span>
            <span className="text-gray-800">{subtotal.toLocaleString()} EGP</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-gray-600">
              <span>Discount</span>
              <span className="text-green-600">-{discount.toLocaleString()} EGP</span>
            </div>
          )}
          <div className="flex justify-between text-gray-600">
            <span>Shipping</span>
            {isFreeShipping ? <span className="text-green-600">FREE</span> : <span className="text-gray-800">{shipping} EGP</span>}
          </div>
        </div>

        <div className="flex items-end justify-between">
          <span className="text-lg font-semibold text-gray-800">Total</span>
          <span className="text-3xl font-bold text-gray-800">
            {total.toLocaleString()} <span className="text-base font-normal text-gray-500">EGP</span>
          </span>
        </div>

        {/* Promo code: a button first, then an input after clicking it */}
        {showCoupon ? (
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (couponName.trim()) apply(couponName.trim());
            }}
            className="flex gap-2"
          >
            <input
              value={couponName}
              onChange={(event) => setCouponName(event.target.value)}
              placeholder="Enter promo code"
              className="min-w-0 flex-1 rounded-xl border-2 border-gray-200 px-4 py-3 outline-none focus:border-green-500"
            />
            <button type="submit" disabled={isApplying} className="rounded-xl bg-gray-900 px-5 font-semibold text-white hover:bg-gray-800 disabled:opacity-60">
              {isApplying ? "..." : "Apply"}
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setShowCoupon(true)}
            className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-200 py-3.5 text-gray-700 hover:border-green-500 hover:text-green-600"
          >
            <TagIcon className="size-5" /> Apply Promo Code
          </button>
        )}

        <Link
          href="/checkout"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-green-600 to-green-700 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/20 hover:from-green-700 hover:to-green-800"
        >
          <LockIcon className="size-5" /> Secure Checkout
        </Link>

        <div className="flex justify-center gap-6 text-sm text-gray-500">
          <span className="flex items-center gap-2"><ShieldIcon className="size-4 text-green-600" /> Secure Payment</span>
          <span className="flex items-center gap-2"><TruckIcon className="size-4 text-blue-500" /> Fast Delivery</span>
        </div>
      </div>
    </aside>
  );
}
