"use client";

import Image from "next/image";
import Link from "next/link";
import Loading from "@/app/loading";
import { ArrowLeftIcon, CartIcon, HeartIcon, TrashIcon } from "@/components/ui/Icons";
import { useToggleWishlist, useWishlist } from "../_hooks/useWishlist";

export default function WishlistContent() {
  const { data: wishlist, isPending, isError } = useWishlist();
  const { mutate: removeProduct, isPending: isRemoving, variables } = useToggleWishlist();

  const count = wishlist?.length ?? 0;

  return (
    <>
      {/* Title */}
      <section className="border-b border-gray-100 bg-white py-8">
        <div className="container">
          <p className="text-sm text-gray-500">
            <Link href="/" className="hover:text-green-600">Home</Link> / <span className="text-gray-800">Wishlist</span>
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-xl bg-red-50 text-red-500">
              <HeartIcon className="size-6 fill-current" />
            </span>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">My Wishlist</h1>
              <p className="text-gray-500">{count} {count === 1 ? "item" : "items"} saved</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        {isPending ? (
          <Loading text="Loading your wishlist..." />
        ) : isError ? (
          <p className="py-20 text-center text-red-500">Could not load your wishlist, please try again.</p>
        ) : count === 0 ? (
          // Empty state
          <div className="flex flex-col items-center py-16 text-center">
            <span className="grid size-24 place-items-center rounded-full bg-gray-100 text-gray-400">
              <HeartIcon className="size-10" />
            </span>
            <h2 className="mt-6 text-xl font-bold text-gray-800">Your wishlist is empty</h2>
            <p className="mt-2 text-gray-600">Save the products you love by clicking the heart icon.</p>
            <Link href="/products" className="mt-8 rounded-xl bg-green-600 px-8 py-3 font-semibold text-white hover:bg-green-700">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white">
            <table className="w-full min-w-175 text-left">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="px-8 py-5 font-medium">Product</th>
                  <th className="px-4 py-5 text-center font-medium">Price</th>
                  <th className="px-4 py-5 text-center font-medium">Status</th>
                  <th className="px-8 py-5 text-center font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {wishlist.map((product) => {
                  const inStock = product.quantity > 0;
                  const isThisRemoving = isRemoving && variables?.productId === product._id;
                  return (
                    <tr key={product._id}>
                      <td className="px-8 py-6">
                        <Link href={`/products/${product._id}`} className="flex items-center gap-5">
                          <span className="grid size-24 shrink-0 place-items-center rounded-xl border border-gray-100 bg-gray-50">
                            <Image src={product.imageCover} alt={product.title} width={80} height={80} className="size-20 object-contain" />
                          </span>
                          <span>
                            <span className="line-clamp-1 text-lg text-gray-800 hover:text-green-600">{product.title}</span>
                            <span className="text-gray-500">{product.category?.name}</span>
                          </span>
                        </Link>
                      </td>
                      <td className="px-4 py-6 text-center text-lg font-semibold text-gray-800">
                        {product.priceAfterDiscount || product.price} EGP
                      </td>
                      <td className="px-4 py-6 text-center">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${
                            inStock ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                          }`}
                        >
                          <span className={`size-2 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`} />
                          {inStock ? "In Stock" : "Out of Stock"}
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center justify-center gap-3">
                          {/* Add to Cart: design only for now (we connect it when we build the cart) */}
                          <button type="button" className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700">
                            <CartIcon className="size-5" /> Add to Cart
                          </button>
                          <button
                            type="button"
                            aria-label="Remove from wishlist"
                            onClick={() => removeProduct({ productId: product._id, isInWishlist: true })}
                            disabled={isThisRemoving}
                            className="grid size-12 place-items-center rounded-xl border border-gray-200 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:opacity-50"
                          >
                            <TrashIcon className="size-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <Link href="/products" className="mt-8 inline-flex items-center gap-2 text-gray-600 hover:text-green-600">
          <ArrowLeftIcon className="size-4" /> Continue Shopping
        </Link>
      </section>
    </>
  );
}
