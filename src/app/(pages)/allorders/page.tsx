import { jwtDecode } from "jwt-decode";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { BagIcon, BoxIcon } from "@/components/ui/Icons";
import { getUserToken } from "@/next-auth/getUserToken";
import { getUserOrders } from "./_api/order.api";
import OrderCom from "./_components/OrderCom";

export const metadata: Metadata = { title: "My Orders" };

export default function AllOrdersPage() {
  return (
    <section className="container py-8">
      <p className="text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link> / <span className="text-gray-800">My Orders</span>
      </p>

      {/* The orders need the user's cookie, so they load inside Suspense */}
      <Suspense fallback={<Loading text="Loading your orders..." />}>
        <OrdersList />
      </Suspense>
    </section>
  );
}

async function OrdersList() {
  const token = await getUserToken();
  if (!token) throw new Error("unauthorized");

  // The user id is inside the token
  const userToken = jwtDecode<{ id: string }>(token);
  const orders = await getUserOrders(userToken.id);

  // Newest order first
  const sortedOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-green-600 text-white shadow-lg shadow-green-600/20">
            <BagIcon className="size-6" />
          </span>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">My Orders</h1>
            <p className="text-gray-500">Track and manage your {orders.length} orders</p>
          </div>
        </div>
        <Link href="/products" className="flex items-center gap-2 font-medium text-green-600 hover:underline">
          <BagIcon className="size-4" /> Continue Shopping
        </Link>
      </div>

      {sortedOrders.length === 0 ? (
        <div className="flex flex-col items-center py-16 text-center">
          <span className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
            <BoxIcon className="size-10" />
          </span>
          <h2 className="mt-6 text-xl font-bold text-gray-800">No orders yet</h2>
          <p className="mt-2 text-gray-600">When you place an order, it will show up here.</p>
          <Link href="/products" className="mt-8 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {sortedOrders.map((order) => (
            <OrderCom key={order._id} order={order} />
          ))}
        </div>
      )}
    </>
  );
}
