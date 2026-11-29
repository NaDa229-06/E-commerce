"use client";

import Image from "next/image";
import { useState } from "react";
import {
  BoxIcon,
  CalendarIcon,
  CardIcon,
  CashIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  FileTextIcon,
  MapPinIcon,
  PhoneIcon,
  TruckIcon,
} from "@/components/ui/Icons";
import { Order } from "../types";

// The order status 
function getStatus(order: Order) {
  if (order.isDelivered) return { text: "Delivered", className: "bg-green-50 text-green-600", icon: CheckIcon };
  if (order.isPaid) return { text: "On the way", className: "bg-blue-50 text-blue-600", icon: TruckIcon };
  return { text: "Processing", className: "bg-amber-50 text-amber-600", icon: ClockIcon };
}

export default function OrderCom({ order }: { order: Order }) {
  const [showDetails, setShowDetails] = useState(false);

  const status = getStatus(order);
  const firstItem = order.cartItems[0];
  const itemsCount = order.cartItems.length;
  const isCard = order.paymentMethodType === "card";
  const date = new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const subtotal = order.cartItems.reduce((sum, item) => sum + item.price * item.count, 0);

  return (
    <div className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${showDetails ? "border-green-200" : "border-gray-100"}`}>
      <div className="flex gap-4 p-5 sm:gap-6 sm:p-6">
        {/* First product image + how many other products */}
        <div className="relative shrink-0 self-start">
          <span className="grid size-20 place-items-center rounded-xl border border-gray-100 bg-gray-50 sm:size-24">
            {firstItem && (
              <Image src={firstItem.product.imageCover} alt={firstItem.product.title} width={80} height={80} className="size-16 object-contain sm:size-20" />
            )}
          </span>
          {itemsCount > 1 && (
            <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-gray-900 text-[10px] font-semibold text-white">
              +{itemsCount - 1}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium ${status.className}`}>
                <status.icon className="size-3.5" /> {status.text}
              </span>
              <p className="mt-2 text-xl font-bold text-gray-800">
                <span className="text-gray-400">#</span> {order.id}
              </p>
            </div>
            {/* Payment method icon: purple card / gray cash */}
            <span
              title={isCard ? "Paid by card" : "Cash on delivery"}
              className={`grid size-10 shrink-0 place-items-center rounded-xl ${isCard ? "bg-purple-50 text-purple-600" : "bg-gray-100 text-gray-600"}`}
            >
              {isCard ? <CardIcon className="size-5" /> : <CashIcon className="size-5" />}
            </span>
          </div>

          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-500">
            <span className="flex items-center gap-1"><CalendarIcon className="size-4" /> {date}</span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1"><BoxIcon className="size-4" /> {itemsCount} {itemsCount === 1 ? "item" : "items"}</span>
            {order.shippingAddress?.city && (
              <>
                <span className="text-gray-300">•</span>
                <span className="flex items-center gap-1"><MapPinIcon className="size-4" /> {order.shippingAddress.city}</span>
              </>
            )}
          </p>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <p className="text-2xl font-bold text-gray-800">
              {order.totalOrderPrice.toLocaleString()} <span className="text-sm font-normal text-gray-500">EGP</span>
            </p>
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className={`flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-medium ${
                showDetails ? "bg-green-600 text-white hover:bg-green-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {showDetails ? "Hide" : "Details"} <ChevronDownIcon className={`size-4 transition ${showDetails ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Details: products + address + summary */}
      {showDetails && (
        <div className="border-t border-gray-100 bg-gray-50/50 p-5 sm:p-6">
          <h4 className="flex items-center gap-2 font-semibold text-gray-800">
            <BoxIcon className="size-4 text-green-600" /> Order Items
          </h4>
          <div className="mt-3 space-y-3">
            {order.cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-3 rounded-xl bg-white p-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-gray-50">
                  <Image src={item.product.imageCover} alt={item.product.title} width={40} height={40} className="size-10 object-contain" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 font-medium text-gray-800">{item.product.title}</p>
                  <p className="text-xs text-gray-500">{item.count} × {item.price.toLocaleString()} EGP</p>
                </div>
                <p className="text-right font-bold text-gray-800">
                  {(item.count * item.price).toLocaleString()}
                  <span className="block text-xs font-normal text-gray-400">EGP</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {/* Delivery address */}
            <div className="rounded-xl bg-white p-4 text-sm text-gray-600">
              <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                <MapPinIcon className="size-4 text-blue-500" /> Delivery Address
              </h4>
              <p className="font-semibold text-gray-800">{order.shippingAddress?.city}</p>
              <p>{order.shippingAddress?.details}</p>
              <p className="mt-1 flex items-center gap-1"><PhoneIcon className="size-3.5" /> {order.shippingAddress?.phone}</p>
            </div>

            {/* Order summary */}
            <div className="rounded-xl bg-amber-50 p-4 text-sm text-gray-600">
              <h4 className="mb-2 flex items-center gap-2 font-semibold text-gray-800">
                <span className="grid size-5 place-items-center rounded bg-amber-500 text-white"><FileTextIcon className="size-3" /></span>
                Order Summary
              </h4>
              <p className="flex justify-between py-0.5"><span>Subtotal</span><span>{subtotal.toLocaleString()} EGP</span></p>
              <p className="flex justify-between py-0.5"><span>Shipping</span><span>Free</span></p>
              <p className="mt-2 flex justify-between border-t border-amber-200 pt-2 font-bold text-gray-800">
                <span>Total</span><span>{order.totalOrderPrice.toLocaleString()} EGP</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
