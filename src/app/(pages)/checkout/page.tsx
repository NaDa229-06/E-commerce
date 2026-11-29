import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Loading from "@/app/loading";
import { ArrowLeftIcon, CartIcon, FileTextIcon } from "@/components/ui/Icons";
import { getCart } from "@/app/(pages)/cart/_api/getCart";
import { getAddresses } from "@/app/(pages)/profile/address/_api/getAddresses";
import CheckoutCom from "./_components/CheckoutCom";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="container py-8">
      <p className="text-sm text-gray-500">
        <Link href="/" className="hover:text-green-600">Home</Link> /{" "}
        <Link href="/cart" className="hover:text-green-600">Cart</Link> / <span className="text-gray-800">Checkout</span>
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-bold text-gray-800">
            <span className="grid size-12 place-items-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/20">
              <FileTextIcon className="size-6" />
            </span>
            Complete Your Order
          </h1>
          <p className="mt-2 text-gray-500">Review your items and complete your purchase</p>
        </div>
        <Link href="/cart" className="flex items-center gap-2 font-medium text-green-600 hover:underline">
          <ArrowLeftIcon className="size-4" /> Back to Cart
        </Link>
      </div>

      {/* The cart and the addresses need the user's cookie, so they load inside Suspense */}
      <Suspense fallback={<Loading text="Loading your cart..." />}>
        <CheckoutContent />
      </Suspense>
    </section>
  );
}

async function CheckoutContent() {
  const [cart, addresses] = await Promise.all([getCart(), getAddresses()]);

  // Nothing in the cart → nothing to pay for
  if (!cart || cart.data.products.length === 0) {
    return (
      <div className="flex flex-col items-center py-16 text-center">
        <span className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
          <CartIcon className="size-10" />
        </span>
        <h2 className="mt-6 text-xl font-bold text-gray-800">Your cart is empty</h2>
        <Link href="/products" className="mt-6 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700">
          Start Shopping
        </Link>
      </div>
    );
  }

  return <CheckoutCom cartId={cart.cartId} cart={cart} addresses={addresses} />;
}
